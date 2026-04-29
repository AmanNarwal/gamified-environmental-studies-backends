const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
require('dotenv').config();

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    const token = authHeader.split(' ')[1];
    
    // Custom JWT tokens are typically shorter than Google OAuth tokens
    const isCustomAuth = token.length < 500; 

    if (token && isCustomAuth) {
      // Verify standard email/password JWT
      const secret = process.env.JWT_SECRET || 'secret';
      const decoded = jwt.verify(token, secret);
      req.userId = decoded?.id;
    } else {
      // Verify Google SSO Token
      const ticket = await client.verifyIdToken({
        idToken: token,
        audience: process.env.GOOGLE_CLIENT_ID,
      });
      const payload = ticket.getPayload();
      
      // We must match Google email to check user
      const User = require('../models/User');
      const user = await User.findOne({ email: payload.email });
      req.userId = user ? user._id : payload?.sub; 
    }

    next();
  } catch (error) {
    console.error('Token Verification Error:', error.message);
    res.status(403).json({ message: 'Invalid or expired token.' });
  }
};

module.exports = { verifyToken };
