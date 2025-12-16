import multer from 'multer';
import mongoose from 'mongoose';
import { Readable } from 'stream';

const storage = multer.memoryStorage();
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } }); // 10 MB limit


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


export default {
  single: (fieldName) => [upload.single(fieldName), gridFsUploader],
  array: (fieldName, maxCount = 5) => [upload.array(fieldName, maxCount), gridFsUploader]
};


