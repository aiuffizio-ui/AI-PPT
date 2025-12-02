import pptxgen from "pptxgenjs";
import { PresentationSchema, FormData } from "../types";
import { generateSlideImage } from "./geminiService";

export const createPptx = async (
  schema: PresentationSchema, 
  formData: FormData, 
  onProgress: (msg: string) => void
): Promise<void> => {
  const pres = new pptxgen();

  // Metadata
  pres.title = String(schema.title || "Presentation");
  pres.subject = String(formData.purpose || "");
  pres.author = "SlideGen AI";

  // Master Slide Definition (Theme)
  // FIXED: Use 'slideNumber' prop instead of an object in 'text' field to avoid "p.text.includes is not a function" error
  pres.defineSlideMaster({
    title: "MASTER_SLIDE",
    background: { color: "FFFFFF" },
    slideNumber: { x: "90%", y: "92%", w: "5%", h: "5%", align: "right", fontSize: 12, color: "666666" },
    objects: [
      // Decorative bar at bottom
      { 
        rect: { x: 0, y: "95%", w: "100%", h: "5%", fill: { color: formData.themeColor } } 
      }
    ],
  });

  const slides = Array.isArray(schema.slides) ? schema.slides : [];
  const totalSlides = slides.length;

  for (let i = 0; i < totalSlides; i++) {
    const slideData = slides[i];
    onProgress(`Generating slide ${i + 1} of ${totalSlides}...`);

    let generatedImageBase64: string | null = null;
    
    // Generate image if requested and description exists
    if (formData.useImages && slideData.imageDescription) {
       onProgress(`Creating visualization for slide ${i + 1}...`);
       generatedImageBase64 = await generateSlideImage(slideData.imageDescription);
    }

    const slide = pres.addSlide({ masterName: "MASTER_SLIDE" });

    // Speaker Notes - Ensure string
    if (formData.includeNotes && slideData.speakerNotes) {
      slide.addNotes(String(slideData.speakerNotes));
    }

    // Safely get title and bullets - Ensure strictly strings to prevent "includes" errors
    const title = String(slideData.title || "Untitled Slide");
    const bullets = Array.isArray(slideData.bullets) ? slideData.bullets.map(b => String(b || "")) : [];

    // --- Layout Handling ---

    // 1. Title Slide
    if (slideData.layout === 'title') {
      slide.background = { color: "F8FAFC" }; // Slate-50
      
      // Title
      slide.addText(title, {
        x: 0.5, y: "30%", w: "90%", h: 1.5,
        fontSize: 44,
        color: formData.themeColor,
        bold: true,
        align: "center",
        fontFace: "Arial"
      });

      // Subtitle (or first bullet as subtitle if available)
      const sub = String(schema.subtitle || bullets[0] || "");
      if (sub) {
        slide.addText(sub, {
          x: 1, y: "50%", w: "80%", h: 1,
          fontSize: 24,
          color: "475569",
          align: "center",
          fontFace: "Arial"
        });
      }
    } 
    // 2. Title and Content (Standard)
    else if (slideData.layout === 'title-and-content') {
      // Title Bar
      slide.addText(title, {
        x: 0.5, y: 0.5, w: "90%", h: 1,
        fontSize: 32,
        color: formData.themeColor,
        bold: true,
        fontFace: "Arial"
      });

      const hasImage = !!generatedImageBase64;
      const textWidth = hasImage ? "50%" : "90%";

      // Bullets
      if (bullets.length > 0) {
        // Map to object ensures valid structure for pptxgenjs, text property must be string
        slide.addText(bullets.map(b => ({ text: b, options: { breakLine: true } })), {
            x: 0.5, y: 1.8, w: textWidth, h: "70%",
            fontSize: 18,
            color: "333333",
            bullet: true,
            paraSpaceBefore: 10,
            fontFace: "Arial"
        });
      }

      // Image
      if (hasImage && generatedImageBase64) {
        slide.addImage({
          data: generatedImageBase64,
          x: "55%", y: 1.8, w: "40%", h: 3.5,
          sizing: { type: "contain", w: "40%", h: 3.5 }
        });
      }
    }
    // 3. Two Content (Comparison or Columns)
    else if (slideData.layout === 'two-content') {
       slide.addText(title, {
        x: 0.5, y: 0.5, w: "90%", h: 1,
        fontSize: 32,
        color: formData.themeColor,
        bold: true,
        align: "center",
        fontFace: "Arial"
      });
      
      // Left Column (First half of bullets)
      const half = Math.ceil(bullets.length / 2);
      const leftBullets = bullets.slice(0, half);
      const rightBullets = bullets.slice(half);

      if (leftBullets.length > 0) {
        slide.addText(leftBullets.map(b => ({ text: b, options: { breakLine: true } })), {
            x: 0.5, y: 1.8, w: "45%", h: "60%",
            fontSize: 18,
            color: "333333",
            bullet: true,
            fontFace: "Arial"
        });
      }

      if (generatedImageBase64) {
         // If image exists, put it on right
         slide.addImage({
          data: generatedImageBase64,
          x: "52%", y: 1.8, w: "43%", h: 3.5
        });
      } else if (rightBullets.length > 0) {
         // Else put text on right
         slide.addText(rightBullets.map(b => ({ text: b, options: { breakLine: true } })), {
          x: "52%", y: 1.8, w: "43%", h: "60%",
          fontSize: 18,
          color: "333333",
          bullet: true,
          fontFace: "Arial"
        });
      }
    }
    // 4. Section Header
    else if (slideData.layout === 'section-header') {
      slide.background = { color: formData.themeColor };
      
      slide.addText(title, {
        x: 1, y: "40%", w: "80%", h: 1.5,
        fontSize: 40,
        color: "FFFFFF",
        bold: true,
        align: "center",
        fontFace: "Arial"
      });

       if (generatedImageBase64) {
        slide.addImage({
          data: generatedImageBase64,
          x: "40%", y: "60%", w: "20%", h: 2
        });
       }
    }
    // Fallback
    else {
      slide.addText(title, { x: 0.5, y: 0.5, w: "90%", h: 1, fontSize: 32, bold: true });
      if (bullets.length > 0) {
        // Join with newline to ensure single string is passed
        slide.addText(bullets.join("\n"), { x: 0.5, y: 1.5, w: "90%", h: 4, bullet: true });
      }
    }
  }

  onProgress("Finalizing file...");
  await pres.writeFile({ fileName: `Generated_Presentation_${Date.now()}.pptx` });
};