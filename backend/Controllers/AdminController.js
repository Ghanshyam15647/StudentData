
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import User from '../Models/AdminModel.js';

dotenv.config();

const authenticateAdmin = async (req, res) => {
  try {
    const { name, dob, email, password } = req.body;

    // validation
    if (!name || !dob || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    
    const hashedPassword = await bcrypt.hash(password, 10);

    // create user
    const user = await User.create({
      name,
      dob,
      email,
      password: hashedPassword
    });

    // generate token
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    // remove password before sending
    const userObj = user.toObject ? user.toObject() : user;
    delete userObj.password;

    res.status(201).json({
      success: true,
      token,
      user: userObj
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// ================= LOGIN =================
const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password required' });
    }

    // find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'User not found' });
    }

    // compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Wrong password' });
    }

    // generate token
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    const userObj = user.toObject ? user.toObject() : user;
    delete userObj.password;

    res.status(200).json({
      success: true,
      token,
      user: userObj
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// ================= EXPORT =================
export {
  authenticateAdmin,
  adminLogin,
};

