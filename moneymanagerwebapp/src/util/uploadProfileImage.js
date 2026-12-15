import { API_ENDPOINTS } from "./apiEndpoints.js";

const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

const uploadProfileImage = async (image) => {
  if (!image) {
    return "";
  }

  const formData = new FormData();

  formData.append("file", image);

  formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

  try {
    const response = await fetch(API_ENDPOINTS.UPLOAD_IMAGE, {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || "Cloudinary upload failed");
    }

    console.log("Image uploaded successfully", data);

    return data.secure_url;
  } catch (error) {
    console.error("Cloudinary upload error:", error);

    throw error;
  }
};

export default uploadProfileImage;
