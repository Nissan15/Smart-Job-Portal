import Groq from "groq-sdk";

interface SkillExtractionResult {
  skills: string[];
  summary: string;
  experience_level: string;
}

/**
 * Extract skills from resume text using Groq API
 * @param resumeText - The extracted text from the resume
 * @returns Extracted skills and profile information
 */
export async function analyzeResumeWithAI(
  resumeText: string
): Promise<SkillExtractionResult> {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;

  if (!apiKey || apiKey === "your_groq_api_key_here") {
    throw new Error("Groq API key not configured. Please add VITE_GROQ_API_KEY to your .env.local");
  }

  try {
    const client = new Groq({ apiKey, dangerouslyAllowBrowser: true });

    const message = await client.chat.completions.create({
      messages: [
        {
          role: "user",
          content: `Analyze this resume and extract key information. Return a JSON object with:
1. "skills" - array of technical and professional skills (max 10-15 skills)
2. "summary" - one line professional summary (max 100 characters)
3. "experience_level" - either "entry", "mid", "senior", or "lead"

Resume text:
${resumeText}

Return ONLY valid JSON, no markdown formatting. Example format:
{"skills": ["JavaScript", "React", "Node.js"], "summary": "Full-stack developer with 5 years of experience", "experience_level": "mid"}`,
        },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.3,
      max_tokens: 500,
    });

    // Extract the text content from the response
    const responseText =
      message.choices[0]?.message?.content || "";

    try {
      // Clean the response - remove markdown formatting if present
      const cleanedText = responseText
        .replace(/```json\n?/g, "")
        .replace(/```\n?/g, "")
        .trim();

      const result = JSON.parse(cleanedText);

      // Validate the response structure
      if (!Array.isArray(result.skills)) {
        result.skills = [];
      }

      // Filter out empty skills and limit to 15
      result.skills = result.skills
        .filter((skill: string) => skill && typeof skill === "string")
        .slice(0, 15)
        .map((skill: string) => skill.trim());

      return {
        skills: result.skills || [],
        summary: result.summary || "",
        experience_level: result.experience_level || "mid",
      };
    } catch (error) {
      console.error("Failed to parse AI response:", error);
      throw new Error("Failed to parse resume analysis response");
    }
  } catch (error) {
    if (error instanceof Groq.APIError) {
      throw new Error(`API Error: ${error.message}`);
    }
    throw error;
  }
}

/**
 * Extract text from a file (PDF or image)
 * @param file - The uploaded file
 * @returns Extracted text content
 */
export async function extractTextFromFile(file: File): Promise<string> {
  console.log(`Extracting text from file: ${file.name} (${file.type})`);
  
  if (file.type === "application/pdf") {
    try {
      // Try PDF text extraction first
      console.log("Attempting direct PDF text extraction...");
      return await extractTextFromPDF(file);
    } catch (pdfError) {
      console.log("PDF text extraction failed:", pdfError);
      console.log("Attempting OCR extraction...");
      // Fallback to OCR for scanned PDFs
      return await extractTextFromPDFWithOCR(file);
    }
  } else if (file.type.startsWith("image/")) {
    console.log("Detected image file, using OCR extraction...");
    return extractTextFromImage(file);
  } else {
    throw new Error("Unsupported file type. Please upload a PDF or image.");
  }
}

/**
 * Extract text from PDF file
 */
async function extractTextFromPDF(file: File): Promise<string> {
  try {
    // Use pdfjs-dist directly
    const pdfjsLib = await import("pdfjs-dist");
    
    // Set up the worker
    const workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;
    pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;

    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

    let fullText = "";

    for (let i = 1; i <= Math.min(pdf.numPages, 5); i++) {
      try {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items
          .map((item: any) => (item.str ? item.str : ""))
          .join(" ");
        fullText += pageText + "\n";
      } catch (pageError) {
        console.warn(`Failed to extract text from page ${i}:`, pageError);
        continue;
      }
    }

    if (fullText.trim().length === 0) {
      throw new Error("No text could be extracted from the PDF. Try converting it to an image or text format.");
    }

    return fullText;
  } catch (error) {
    console.error("PDF extraction error:", error);
    throw new Error("Failed to extract text from PDF. Please try an image or ensure the PDF is not scanned/image-based.");
  }
}

/**
 * Extract text from PDF file with OCR fallback for scanned PDFs
 */
async function extractTextFromPDFWithOCR(file: File): Promise<string> {
  let worker: any = null;
  
  try {
    console.log("Starting PDF OCR extraction...");
    const pdfjsLib = await import("pdfjs-dist");
    
    // Set up the worker
    const workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;
    pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;

    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    console.log(`PDF loaded with ${pdf.numPages} pages`);

    let fullText = "";
    const TesseractModule = await import("tesseract.js");
    const Tesseract = TesseractModule.default;
    
    console.log("Creating Tesseract worker...");
    worker = await Tesseract.createWorker();

    // Process first 2 pages max for faster processing
    const pagesToProcess = Math.min(pdf.numPages, 2);
    console.log(`Processing ${pagesToProcess} pages for OCR...`);
    
    for (let i = 1; i <= pagesToProcess; i++) {
      try {
        console.log(`Processing page ${i}...`);
        const page = await pdf.getPage(i);
        
        // Render at higher scale for better OCR accuracy
        const viewport = page.getViewport({ scale: 2 });
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        
        const context = canvas.getContext("2d");
        if (!context) {
          console.warn(`No canvas context for page ${i}`);
          continue;
        }

        // Render page to canvas
        const renderTask = page.render({
          canvasContext: context,
          viewport,
        });
        
        await renderTask.promise;
        console.log(`Page ${i} rendered to canvas`);
        
        // Convert canvas to data URL
        const imageData = canvas.toDataURL("image/png");
        console.log(`Canvas converted to image data (${imageData.length} bytes)`);
        
        // Perform OCR on the canvas image
        const { data } = await worker.recognize(imageData);
        console.log(`OCR completed for page ${i}, extracted: ${data.text.length} characters`);
        
        fullText += data.text + "\n";
      } catch (pageError) {
        console.error(`Failed to process page ${i}:`, pageError);
        continue;
      }
    }

    if (worker) {
      console.log("Terminating Tesseract worker...");
      await worker.terminate();
    }

    const extractedLength = fullText.trim().length;
    console.log(`OCR extraction complete. Total text: ${extractedLength} characters`);

    if (extractedLength === 0) {
      throw new Error("No text could be extracted from any PDF page");
    }

    return fullText;
  } catch (error) {
    console.error("PDF OCR extraction error:", error);
    
    if (worker) {
      try {
        await worker.terminate();
      } catch (e) {
        console.error("Error terminating worker:", e);
      }
    }
    
    throw new Error(
      `OCR extraction failed: ${error instanceof Error ? error.message : "Unknown error"}. ` +
      `Please ensure you have a valid PDF and try again.`
    );
  }
}

/**
 * Extract text from image using OCR (Tesseract)
 */
async function extractTextFromImage(file: File): Promise<string> {
  try {
    // Dynamic import to avoid bundling issues
    const TesseractModule = await import("tesseract.js");
    const Tesseract = TesseractModule.default;

    const imageUrl = URL.createObjectURL(file);
    
    try {
      const worker = await Tesseract.createWorker();
      const { data } = await worker.recognize(imageUrl);
      await worker.terminate();

      URL.revokeObjectURL(imageUrl);

      if (!data.text || data.text.trim().length === 0) {
        throw new Error("No text detected in image");
      }

      return data.text;
    } catch (error) {
      URL.revokeObjectURL(imageUrl);
      throw error;
    }
  } catch (error) {
    console.error("Image OCR error:", error);
    throw new Error("Failed to extract text from image. Please try uploading a PDF or a clearer image.");
  }
}
