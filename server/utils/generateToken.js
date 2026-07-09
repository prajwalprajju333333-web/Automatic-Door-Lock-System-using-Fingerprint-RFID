import jwt from 'jsonwebtoken';

const generateToken = (id, role) => jwt.sign({ id, role }, process.env.JWT_SECRET || 'dev-secret', { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

export default generateToken;
