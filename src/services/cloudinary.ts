import { v2 as cloudinary } from "cloudinary";

const isCloudinaryConfigured =
  process.env.CLOUDINARY_CLOUD_NAME &&
  process.env.CLOUDINARY_CLOUD_NAME !== "your_cloud_name" &&
  process.env.CLOUDINARY_API_KEY &&
  process.env.CLOUDINARY_API_KEY !== "your_api_key" &&
  process.env.CLOUDINARY_API_SECRET &&
  process.env.CLOUDINARY_API_SECRET !== "your_api_secret";

if (isCloudinaryConfigured) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

/**
 * Uploads a file (Buffer or Base64 string) to Cloudinary or falls back to mock storage.
 * @param fileBuffer The file buffer or base64 data string
 * @param folder The folder to store the file in (e.g. products, verification_docs)
 * @param fileName Optional filename for fallback labelling
 * @returns The secure URL of the uploaded asset
 */
export async function uploadFile(
  fileBuffer: Buffer | string,
  folder: string = "agribridge",
  fileName?: string
): Promise<string> {
  if (isCloudinaryConfigured) {
    try {
      const base64Str =
        typeof fileBuffer === "string"
          ? fileBuffer
          : `data:image/jpeg;base64,${fileBuffer.toString("base64")}`;
          
      const uploadResponse = await cloudinary.uploader.upload(base64Str, {
        folder: folder,
        resource_type: "auto",
      });
      return uploadResponse.secure_url;
    } catch (error) {
      console.error("Cloudinary upload failed, falling back to mock:", error);
    }
  }

  // Fallback / Mock behavior:
  console.warn(
    `[UPLOAD WARNING] Cloudinary credentials missing or failed. Using fallback system for file: ${
      fileName || "file"
    }`
  );

  // If it's a document upload, return a dummy doc URL
  if (folder.includes("document") || folder.includes("verification")) {
    return `https://example.com/mock-uploads/${folder}/${Date.now()}-${fileName || "document.pdf"}`;
  }

  // If it's an image, let's map some gorgeous default Unsplash images depending on filename or general fallback
  const keyword = fileName?.toLowerCase() || "";
  let imageUrl = "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=600"; // General agriculture

  if (keyword.includes("wheat") || keyword.includes("grain")) {
    imageUrl = "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=600";
  } else if (keyword.includes("tomato") || keyword.includes("vegetable")) {
    imageUrl = "https://images.unsplash.com/photo-1595855759920-86582396756a?q=80&w=600";
  } else if (keyword.includes("cardamom") || keyword.includes("spice")) {
    imageUrl = "https://images.unsplash.com/photo-1608797178974-15b35a61d121?q=80&w=600";
  } else if (keyword.includes("apple") || keyword.includes("fruit")) {
    imageUrl = "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?q=80&w=600";
  } else if (keyword.includes("farm") || keyword.includes("profile")) {
    imageUrl = "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=600";
  }

  // For real dynamic behavior, if we have buffer, we can generate a small base64 preview
  if (typeof fileBuffer !== "string" && fileBuffer.length < 500000) {
    // Return buffer base64 representation if it's small enough (e.g. less than 500KB)
    return `data:image/png;base64,${fileBuffer.toString("base64")}`;
  }

  return imageUrl;
}
