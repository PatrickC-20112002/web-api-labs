import express from 'express';
import bcrypt from 'bcrypt';
import User from './userModel.js';
import jwt from 'jsonwebtoken';

const router = express.Router();

router.post('/register', async (req, res) => {
  const { username, password } = req.body ?? {};

  if (
    typeof username !== 'string' ||
    !username.trim() ||
    typeof password !== 'string' ||
    password.length < 8 ||
    Buffer.byteLength(password, 'utf8') > 72
  ) {
    return res.status(400).json({
      message: 'Invalid username or password'
    });
  }

const existingUser = await User.findOne({
  username: username.trim()
});

if (existingUser) {
  return res.status(409).json({
    message: 'Username already exists'
  });
}

const hashedPassword = await bcrypt.hash(password, 10);

const user = await User.create({
  username: username.trim(),
  password: hashedPassword
});

res.status(201).json({
  message: 'User registered successfully',
  username: user.username
});

});
router.post('/login', async (req, res) => {
  const { username, password } = req.body ?? {};

  if (
    typeof username !== 'string' ||
    !username.trim() ||
    typeof password !== 'string' ||
    !password ||
    Buffer.byteLength(password, 'utf8') > 72
  ) {
    return res.status(400).json({
      message: 'Invalid username or password'
    });
  }

  const user = await User.findOne({
    username: username.trim()
  }).select('+password');

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({
      message: 'Invalid username or password'
    });
  }

  const token = jwt.sign(
    { id: user._id.toString() },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );

  res.json({
    username: user.username,
    token
  });
});
export default router;