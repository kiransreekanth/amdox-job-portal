import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  try {
    // Get token from cookies or Authorization header
    let token = null;

    if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
    } else if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer ")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({ message: "Not authorized, no token provided" });
    }

    // Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return res.status(401).json({ message: "Token is invalid or expired" });
    }

    // Fetch user
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Attach user to request
    req.user = user;
    next();
  } catch (err) {
    console.error("Auth middleware error:", err);
    res.status(500).json({ message: "Server error in auth middleware" });
  }
};

// ✅ NEW: Add requireRole middleware
export const requireRole = (roles = []) => {
  // Convert to array if single role provided
  if (typeof roles === 'string') {
    roles = [roles];
  }

  return async (req, res, next) => {
    try {
      // Get token from cookies or Authorization header
      let token = null;

      if (req.cookies && req.cookies.token) {
        token = req.cookies.token;
      } else if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer ")
      ) {
        token = req.headers.authorization.split(" ")[1];
      }

      if (!token) {
        return res.status(401).json({ 
          success: false, 
          message: "Not authorized, no token provided" 
        });
      }

      // Verify token
      let decoded;
      try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
      } catch (err) {
        return res.status(401).json({ 
          success: false, 
          message: "Token is invalid or expired" 
        });
      }

      // Fetch user
      const user = await User.findById(decoded.id).select("-password");
      if (!user) {
        return res.status(404).json({ 
          success: false, 
          message: "User not found" 
        });
      }

      // Attach user to request with consistent format
      req.user = {
        userId: user._id.toString(),
        id: user._id.toString(),
        email: user.email,
        role: user.role,
        name: user.name
      };

      // Check if user has required role
      if (roles.length && !roles.includes(user.role)) {
        return res.status(403).json({ 
          success: false, 
          message: `Access denied. Required role: ${roles.join(" or ")}. Your role: ${user.role}` 
        });
      }

      next();
    } catch (err) {
      console.error("Auth middleware error:", err);
      res.status(500).json({ 
        success: false, 
        message: "Server error in auth middleware" 
      });
    }
  };
};