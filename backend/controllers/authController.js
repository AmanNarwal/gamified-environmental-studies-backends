import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { OAuth2Client } from 'google-auth-library';
import dotenv from 'dotenv';
dotenv.config();

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_key';

const generateToken = (userId, email) => {
  return jwt.sign({ id: userId, email }, JWT_SECRET, { expiresIn: '7d' });
};

// 1. Standard Email/Password Registration
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    
    user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || 'student',
    });

    const token = generateToken(user._id, user.email);
    res.status(201).json({ user: { id: user._id, name: user.name, email: user.email, role: user.role, points: user.points }, token });
  } catch (error) {
    res.status(500).json({ message: 'Error registering user', error: error.message });
  }
};

// 2. Standard Email/Password Login
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ email });
    if (!user || user.isGoogleUser) {
       return res.status(400).json({ message: 'Invalid credentials or user authenticated via Google' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const token = generateToken(user._id, user.email);
    res.status(200).json({ user: { id: user._id, name: user.name, email: user.email, role: user.role, points: user.points }, token });
  } catch (error) {
    res.status(500).json({ message: 'Error logging in', error: error.message });
  }
};

// 3. Google SSO Login/Signup (Combined)
export const googleAuth = async (req, res) => {
  try {
    const { token, role } = req.body; 
    
    // Verify token locally before trusting user info
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const { sub: googleId, email, name } = payload;

    // Check if user already exists
    let user = await User.findOne({ email });

    if (!user) {
      // It's a new user — create account directly via SSO
      user = await User.create({
        name,
        email,
        isGoogleUser: true,
        role: role || 'student', // default if not provided
      });
    }

    const internalToken = generateToken(user._id, user.email);

    res.status(200).json({ user: { id: user._id, name: user.name, email: user.email, role: user.role, points: user.points }, token: internalToken });
  } catch (error) {
    res.status(500).json({ message: 'Error during Google SSO', error: error.message });
  }
};
