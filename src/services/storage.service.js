const { ImageKit } = require("@imagekit/nodejs");

const imageKitClient = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function uploadFile(file) {
  try {
    const response = await imageKitClient.files.upload({
      file,
      fileName: `music_${Date.now()}`,
      folder:"spotify-backend/music"
    });
    return response;
  } catch (error) {
    console.error("Error uploading file to ImageKit:", error);
    throw new Error("Failed to upload file");
  }
}

module.exports = {
  uploadFile,
};