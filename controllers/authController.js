import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { OAuth2Client } from 'google-auth-library';
import sendEmail from '../utils/sendEmail.js'; // ✅ email utility

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// 🔹 Google Login Controller with email notification
export const googleLogin = async (req, res) => {
  const { token } = req.body;

  try {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const { email, name, sub: googleId, picture } = payload;

    let user = await User.findOne({ email });

    if (!user) {
      // New user registration via Google
      user = await User.create({
        name,
        email,
        googleId,
        profilePic: picture,
        password: null,
      });
    }

    const jwtToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: '7d',
    });

    // ✅ Send email to admin on login
    await sendEmail({
      to: process.env.ADMIN_EMAIL,
      subject: '✅ New Google Login Detected',
      text: `User ${name} (${email}) just logged in via Google on ${new Date().toLocaleString()}.`,
    });

    res.json({ token: jwtToken, user });
  } catch (error) {
    console.error("❌ Google login failed:", error);
    res.status(401).json({ error: "Invalid Google Token" });
  }
};

// 🔹 Normal Signup
export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    console.log("Signup data:", name, email, password);

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'User already exists' });

    const newUser = new User({ name, email, password });
    await newUser.save();

    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

    res.status(201).json({ result: newUser, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// 🔹 Normal Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("Login attempt:", email, password);

    const existingUser = await User.findOne({ email });
    if (!existingUser) return res.status(404).json({ message: 'User not found' });

    const isPasswordCorrect = await bcrypt.compare(password, existingUser.password);
    if (!isPasswordCorrect) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: existingUser._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

    // ✅ Optional: Email notification for normal login too
    await sendEmail({
      to: process.env.ADMIN_EMAIL,
      subject: '🔐 User Logged In',
      text: `User ${existingUser.name} (${email}) logged in via normal method on ${new Date().toLocaleString()}.`,
    });

    res.status(200).json({ result: existingUser, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// 🔹 Admin Login
export const adminLogin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user || !user.isAdmin) {
      return res.status(401).json({ message: 'Unauthorized. Admin access only.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      {
        userId: user._id,
        isAdmin: user.isAdmin,
      },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.status(200).json({
      token,
      message: 'Admin login successful',
    });
  } catch (err) {
    console.error('Admin login error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
