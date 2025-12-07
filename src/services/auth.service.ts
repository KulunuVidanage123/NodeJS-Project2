// src/services/auth.service.ts
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { User } from '../models/user.model';
import { APPLICATION } from '../config/app.config';

// Define a type for registration input (with optional role)
interface RegisterInput {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  age: number;
  department: string;
  role?: 'user' | 'admin'; // ← Optional role, defaults to 'user'
}

// Define a type for login input
interface LoginInput {
  email: string;
  password: string;
}

// Register a new user
export const registerUser = async (data: RegisterInput) => {
  const existingUser = await User.findOne({ email: data.email });
  if (existingUser) {
    throw new Error('User already registered');
  }

  const saltRounds = 12;
  const hashedPassword = await bcrypt.hash(data.password, saltRounds);

  const user = new User({
    ...data,
    password: hashedPassword,
    role: data.role || 'user', // ← Set role (default: 'user')
  });

  const savedUser = await user.save();

  // Remove password from response
  const { password, ...userWithoutPassword } = savedUser.toObject();
  return userWithoutPassword;
};

// Login user and generate JWT (include role in token)
export const loginUser = async (data: LoginInput) => {
  const user = await User.findOne({ email: data.email });
  if (!user) {
    throw new Error('Invalid email or password');
  }

  const isMatch = await bcrypt.compare(data.password, user.password);
  if (!isMatch) {
    throw new Error('Invalid email or password');
  }

  // ✅ Include `role` in JWT payload
  const token = jwt.sign(
    {
      id: user._id,
      email: user.email,
      role: user.role, // ← Critical for RBA
    },
    APPLICATION.JWT_SECRET || 'your_jwt_secret_key',
    { expiresIn: '7d' }
  );

  const { password, ...userWithoutPassword } = user.toObject();
  return { user: userWithoutPassword, token };
};