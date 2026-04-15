const express = require('express');
const fs = require('fs');
const path = require('path');
const { randomUUID } = require('crypto');
const cloudinary = require('../config/cloudinary');
const upload = require('../middleware/upload');
const { verifyFirebaseToken } = require('../middleware/auth');
const { failure, success } = require('../utils/responseHandler');
const prisma = require('../config/database');

const router = express.Router();
const uploadsDir = path.join(process.cwd(), 'uploads');

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

async function persistMediaAsset(payload, userUid) {
  try {
    let uploadedById;
    if (userUid) {
      const user = await prisma.user.findUnique({ where: { firebaseUid: userUid } });
      uploadedById = user?.id;
    }

    return await prisma.mediaAsset.create({
      data: {
        ...payload,
        uploadedById,
      },
    });
  } catch (error) {
    return {
      id: randomUUID(),
      ...payload,
      createdAt: new Date(),
    };
  }
}

function shouldUseLocalStorage() {
  return (
    process.env.STORAGE_PROVIDER === 'local' ||
    !process.env.CLOUDINARY_CLOUD_NAME ||
    !process.env.CLOUDINARY_API_KEY ||
    !process.env.CLOUDINARY_API_SECRET
  );
}

async function uploadSingleLocal(file) {
  const ext = path.extname(file.originalname || '') || '.jpg';
  const fileName = `${Date.now()}-${randomUUID()}${ext}`;
  const fullPath = path.join(uploadsDir, fileName);
  fs.writeFileSync(fullPath, file.buffer);

  return {
    url: `/uploads/${fileName}`,
    provider: 'local',
    localPath: fullPath,
    mimeType: file.mimetype,
    size: file.size,
  };
}

router.post('/image', verifyFirebaseToken, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) return failure(res, 'No file uploaded', 400);

    let resultPayload;
    if (shouldUseLocalStorage()) {
      resultPayload = await uploadSingleLocal(req.file);
    } else {
      const cloudResult = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          { folder: 'azo-main', resource_type: 'image' },
          (error, uploadResult) => {
            if (error) reject(error);
            else resolve(uploadResult);
          }
        );
        uploadStream.end(req.file.buffer);
      });

      resultPayload = {
        url: cloudResult.secure_url,
        provider: 'cloudinary',
        publicId: cloudResult.public_id,
        width: cloudResult.width,
        height: cloudResult.height,
        mimeType: req.file.mimetype,
        size: req.file.size,
      };
    }

    const asset = await persistMediaAsset(resultPayload, req.user.uid);

    return success(res, {
      id: asset.id,
      url: asset.url,
      provider: asset.provider,
      publicId: asset.publicId,
      width: asset.width,
      height: asset.height,
    }, 'Image uploaded successfully');
  } catch (error) {
    return failure(res, 'Error uploading image');
  }
});

router.post('/images', verifyFirebaseToken, upload.array('images', 10), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) return failure(res, 'No files uploaded', 400);

    const results = await Promise.all(
      req.files.map(async (file) => {
        let payload;
        if (shouldUseLocalStorage()) {
          payload = await uploadSingleLocal(file);
        } else {
          const cloudResult = await new Promise((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
              { folder: 'azo-main', resource_type: 'image' },
              (error, uploadResult) => {
                if (error) reject(error);
                else resolve(uploadResult);
              }
            );
            uploadStream.end(file.buffer);
          });

          payload = {
            url: cloudResult.secure_url,
            provider: 'cloudinary',
            publicId: cloudResult.public_id,
            width: cloudResult.width,
            height: cloudResult.height,
            mimeType: file.mimetype,
            size: file.size,
          };
        }

        const asset = await persistMediaAsset(payload, req.user.uid);
        return {
          id: asset.id,
          url: asset.url,
          provider: asset.provider,
          publicId: asset.publicId,
        };
      })
    );

    return success(res, results, 'Images uploaded successfully');
  } catch (error) {
    return failure(res, 'Error uploading images');
  }
});

module.exports = router;
