import Admin from "../models/Admin.js";
import jwt from "jsonwebtoken";

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// @desc    Register new admin
// @route   POST /admin-register
export const registerAdmin = async (req, res) => {
  try {
    const { name, email, serviceType, location, username, password } = req.body;

    // Check if username or email already exists
    const usernameExists = await Admin.findOne({ username });
    if (usernameExists) return res.status(400).json({ message: "Username already exists" });

    const emailExists = await Admin.findOne({ email });
    if (emailExists) return res.status(400).json({ message: "Email already exists" });

    // Create new admin
    const admin = await Admin.create({
      name,
      email,
      serviceType,
      location,
      username,
      password,
    });

    if (admin) {
      res.status(201).json({
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        serviceType: admin.serviceType,
        location: admin.location,
        username: admin.username,
        token: generateToken(admin._id),
      });
    } else {
      res.status(400).json({ message: "Invalid admin data" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Admin login
// @route   POST /admin-login
export const loginAdmin = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Find admin by username
    const admin = await Admin.findOne({ username });

    // Check password
    if (admin && (await admin.matchPassword(password))) {
      res.json({
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        serviceType: admin.serviceType,
        location: admin.location,
        username: admin.username,
        token: generateToken(admin._id),
      });
    } else {
      res.status(401).json({ message: "Invalid username or password" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};