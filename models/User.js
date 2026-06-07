import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: { type: String },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  password: { type: String }, // ✅ optional for Google users
  googleId: { type: String },  // ✅ used for Google login
  profilePic: { type: String },
  isAdmin: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

// ✅ Securely hash only valid, non-empty password when modified
userSchema.pre('save', async function (next) {
  if (this.isModified('password') && typeof this.password === 'string' && this.password.length > 0) {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  }
  next();
});

// ✅ Compare raw and hashed password
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
export default User;
