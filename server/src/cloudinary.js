import { Readable } from "node:stream";
import { v2 as cloudinary } from "cloudinary";
import { config } from "./config.js";

export const isCloudinaryConfigured = () =>
  Boolean(config.cloudinary.cloudName && config.cloudinary.apiKey && config.cloudinary.apiSecret);

function configure() {
  cloudinary.config({
    cloud_name: config.cloudinary.cloudName,
    api_key: config.cloudinary.apiKey,
    api_secret: config.cloudinary.apiSecret,
    secure: true,
  });
}

export async function uploadCafePhoto(buffer) {
  configure();
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "brewmap/cafes", resource_type: "image" },
      (error, result) => {
        if (error) return reject(error);
        if (!result?.secure_url || !result.public_id) return reject(new Error("Cloudinary returned no uploaded image"));
        resolve({ url: result.secure_url, publicId: result.public_id });
      },
    );
    Readable.from([buffer]).pipe(stream);
  });
}

export async function deleteCloudinaryPhoto(publicId) {
  configure();
  await cloudinary.uploader.destroy(publicId, { resource_type: "image" });
}
