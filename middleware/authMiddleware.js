const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  try {
    // Token comes in the header like: Authorization: Bearer <token>
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'No token, access denied' });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // now every route can read req.user.id and req.user.role
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is invalid or expired' });
  }
};

// Extra middleware — admin only routes
const adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admins only' });
  }
  next();
};

module.exports = { auth, adminOnly };