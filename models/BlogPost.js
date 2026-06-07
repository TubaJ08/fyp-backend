import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema({
  title: String,
  excerpt: String,
  content: String,
  tags: [String],
  imageUrl: String,
}, { timestamps: true });

export default mongoose.model('BlogPost', blogSchema);
