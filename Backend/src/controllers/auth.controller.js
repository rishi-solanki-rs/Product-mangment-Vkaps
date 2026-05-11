const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { z } = require('zod');

const User = require('../models/User.js');
const ApiError = require('../utils/ApiError.js');
const asyncHandler = require('../utils/asyncHandler.js');

const loginSchema = z.object({
  email: z.string().trim().email('A valid email is required'),
  password: z.string().trim().min(1, 'Password is required'),
});

const login = asyncHandler(async (req, res) => {
  const payload = loginSchema.safeParse(req.body);

  if (!payload.success) {
    const message = payload.error.issues.map((issue) => issue.message).join(', ');
    throw new ApiError(400, message, payload.error.flatten());
  }

  const { email, password } = payload.data;
  const normalizedEmail = email.toLowerCase();
  const user = await User.findOne({ email: normalizedEmail });

  if (!user) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const passwordMatches = await bcrypt.compare(password, user.password);

  if (!passwordMatches) {
    throw new ApiError(401, 'Invalid email or password');
  }
  if (!process.env.JWT_SECRET) {
    throw new ApiError(500, 'JWT secret is not configured');
  }

  const token = jwt.sign(
    {
      sub: user._id.toString(),
      email: user.email,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || '1d',
    }
  );
  const maxAge = (() => {
    const raw = process.env.JWT_EXPIRES_IN || '1d';
    if (typeof raw === 'string' && raw.endsWith('d')) {
      const days = parseInt(raw.replace('d', ''), 10) || 1;
      return days * 24 * 60 * 60 * 1000;
    }
    return 24 * 60 * 60 * 1000;
  })();

  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge,
  });

  res.json({
    success: true,
    message: 'Login successful',
    data: {
      token,
      user: {
        id: user._id,
        email: user.email,
      },
    },
  });
});

const logout = asyncHandler(async (req, res) => {
  
  res.clearCookie('token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
  });

  res.json({
    success: true,
    message: 'Logout successful',
    data: null,
  });
});
module.exports = {
  login,
  logout,
};
