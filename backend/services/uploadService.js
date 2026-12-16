const fs = require('fs');
const path = require('path');
const multer = require('multer');
const { cloudinary, isCloudinaryConfigured } = require('../config/cloudinary');

const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      const err = new Error('Invalid image format. Only JPEG, PNG, WEBP, and AVIF are allowed.');
      err.statusCode = 400;
      return cb(err, false);
    }
    cb(null, true);
  },
});

async function uploadImageBuffer(file) {
  if (isCloudinaryConfigured) {
    return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: 'rental-pay/properties', resource_type: 'image' },
        (error, result) => {
          if (error) return reject(error);
          resolve({ image_url: result.secure_url, public_id: result.public_id });
        }
      );
      stream.end(file.buffer);
    });
  }

  // Local fallback in backend/uploads/ when Cloudinary credentials are not configured
  const uploadsDir = path.join(__dirname, '..', 'uploads');
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
  const ext = path.extname(file.originalname) || '.jpg';
  const filename = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
  const filePath = path.join(uploadsDir, filename);
  await fs.promises.writeFile(filePath, file.buffer);
  return { image_url: `/uploads/${filename}`, public_id: null };
}

async function deleteImageAsset(image) {
  if (image.public_id && isCloudinaryConfigured) {
    await cloudinary.uploader.destroy(image.public_id).catch(() => {});
  } else if (image.image_url && image.image_url.startsWith('/uploads/')) {
    const localPath = path.join(__dirname, '..', image.image_url);
    await fs.promises.unlink(localPath).catch(() => {});
  }
}

module.exports = { upload, uploadImageBuffer, deleteImageAsset };
