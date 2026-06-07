import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from '../models/User.js'; // Adjust path if needed

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ DB Connection Error:', err));

async function createAdmin() {
  const existing = await User.findOne({ email: 'admin3@mail.com' });
  if (existing) {
    console.log('⚠ Admin already exists');
    return process.exit();
  }

  const admin = new User({
    name: 'Hashir',
    email: 'admin3@mail.com',
    password: 'admin123', // 🔑 Raw password — let .pre('save') hash it
    isAdmin: true
  });

  await admin.save(); // ✅ Triggers pre('save') correctly

  console.log('✅ Admin user created');
  process.exit();
}


createAdmin();
