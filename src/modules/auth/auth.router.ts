import { Router } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

// NOTE: This is a simple in-memory users store for local development.
const users: any[] = [
  { id: 'u1', username: 'admin', password: bcrypt.hashSync('password', 8), role: 'admin' },
  { id: 'u2', username: 'user', password: bcrypt.hashSync('password', 8), role: 'user' },
];

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find((u) => u.username === username);
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ success: false, error: 'Invalid credentials' });
  }
  const token = jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '8h' });
  res.json({ success: true, token });
});

router.post('/register', (req, res) => {
  const { username, password, role } = req.body;
  if (users.find((u) => u.username === username)) return res.status(400).json({ success: false, error: 'User exists' });
  const id = uuidv4();
  const hashed = bcrypt.hashSync(password, 8);
  const user = { id, username, password: hashed, role: role || 'user' };
  users.push(user);
  res.json({ success: true, user: { id: user.id, username: user.username, role: user.role } });
});

export default router;
