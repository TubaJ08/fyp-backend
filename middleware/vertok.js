import jwt from 'jsonwebtoken';

export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization || req.headers.Authorization;

  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);  // ✅ Environment variable usage
      req.user = decoded;   // Save basic decoded info (like user id)
      next();
    } catch (err) {
      console.log('🔴 Token Verification Failed:', err.message);
      res.status(401).json({ message: 'Invalid token.' });
    }
  } else {
    res.status(401).json({ message: 'Access Denied. No token provided.' });
  }
};
