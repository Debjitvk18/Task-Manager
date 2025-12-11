import mongoose from 'mongoose';

const CommentSchema = new mongoose.Schema({
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  text: { type: String, required: true },
}, { timestamps: true });

const AttachmentSchema = new mongoose.Schema({
  filename: String,
  contentType: String,
  fileId: mongoose.Schema.Types.ObjectId // GridFS file id
});

const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  pId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // one at a time
  status: { type: String, enum: ['todo', 'inprogress', 'testing', 'done'], default: 'todo' },
  attachments: [AttachmentSchema],
  comments: [CommentSchema]
}, { timestamps: true });

// Virtual tid
TaskSchema.virtual('tid').get(function () { return this._id.toString(); });

export default mongoose.model('Task', TaskSchema);
