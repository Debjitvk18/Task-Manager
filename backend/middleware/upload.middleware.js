// src/middleware/upload.middleware.js
import multer from 'multer';
import mongoose from 'mongoose';
import { Readable } from 'stream';

const storage = multer.memoryStorage();
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } }); // 10 MB limit

// after multer, this middleware will stream file buffer to GridFS and set req.fileMeta
const gridFsUploader = async (req, res, next) => {
  if (!req.file) return next();

  try {
    const db = mongoose.connection.db;
    const bucket = new mongoose.mongo.GridFSBucket(db, { bucketName: 'uploads' });
    const filename = req.file.originalname;
    const contentType = req.file.mimetype;

    const readableStream = Readable.from(req.file.buffer);
    const uploadStream = bucket.openUploadStream(filename, { contentType });

    readableStream.pipe(uploadStream)
      .on('error', (err) => {
        console.error('GridFS upload error', err);
        next(err);
      })
      .on('finish', () => {
        // attach file meta to request
        req.fileMeta = {
          filename,
          contentType,
          fileId: uploadStream.id
        };
        next();
      });
  } catch (err) {
    console.error('Upload middleware error', err);
    next(err);
  }
};

// We export combined middleware: multer first, then uploader
export default {
  single: (fieldName) => [upload.single(fieldName), gridFsUploader],
  array: (fieldName, maxCount = 5) => [upload.array(fieldName, maxCount), gridFsUploader]
};

// For convenience in routes, you can use:
// import upload from '../middleware/upload.middleware.js';
// router.post('/attachfile/:tid', upload.single('file'), attachFile);
// But because `upload.single` returns an array, use like: ...upload.single('file') (spread)
