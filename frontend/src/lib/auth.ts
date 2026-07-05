import jwt from 'jsonwebtoken';
import User from '@/models/User';

export const verifyToken = (token: string) => {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'supersecretjwtkeyforaurawatches123!') as { id: string };
    return decoded.id;
  } catch (err) {
    return null;
  }
};
