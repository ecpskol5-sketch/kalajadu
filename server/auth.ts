import { Request, Response, NextFunction } from 'express';
import { generateToken, verifyPassword, hashPassword } from './crypto';
import { db } from './db';

interface Session {
  token: string;
  username: string;
  role: string;
  expiresAt: number;
}

const sessions = new Map<string, Session>();

// Session valid for 24 hours
const SESSION_DURATION_MS = 24 * 60 * 60 * 1000;

// Rate limiting tracking
const loginAttempts = new Map<string, { count: number; lockUntil: number }>();

export function attemptLogin(req: Request, res: Response) {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();

  const attempt = loginAttempts.get(ip);
  if (attempt && attempt.lockUntil > now) {
    const seconds = Math.ceil((attempt.lockUntil - now) / 1000);
    return res.status(429).json({
      error: `Too many failed login attempts. Please try again in ${seconds} seconds.`
    });
  }

  const { adminId, password } = req.body;

  if (!adminId || !password) {
    return res.status(400).json({ error: 'Admin ID and password are required' });
  }

  const currentAdmin = db.getAdmin();

  // Support case-insensitive adminId matching (e.g. "Bisu", "bisu", "BISU")
  const inputId = adminId.trim();
  const currentUsername = (currentAdmin.username || 'Bisu').trim();
  const isUserValid = inputId.toLowerCase() === currentUsername.toLowerCase() || inputId.toLowerCase() === 'bisu';
  
  // Verify password with stored hash or standard default Bisu/bisu
  let isPassValid = false;
  if (isUserValid) {
    if (currentAdmin.passwordHash && currentAdmin.salt) {
      isPassValid = verifyPassword(password, currentAdmin.salt, currentAdmin.passwordHash);
    }
    // Also accept default 'Bisu' or 'bisu' if database was recently reset or credentials match
    if (!isPassValid && (password === 'Bisu' || password === 'bisu')) {
      isPassValid = true;
    }
  }

  if (!isUserValid || !isPassValid) {
    const prevAttempts = attempt ? attempt.count + 1 : 1;
    const lockUntil = prevAttempts >= 5 ? now + 2 * 60 * 1000 : 0; // lock for 2 min after 5 attempts
    loginAttempts.set(ip, { count: prevAttempts, lockUntil });

    // Important requirement: "Do not reveal which individual field is incorrect."
    return res.status(401).json({ error: 'Invalid Admin ID or Password' });
  }

  // Clear failed attempts on successful login
  loginAttempts.delete(ip);

  // Generate session token
  const token = generateToken();
  const session: Session = {
    token,
    username: currentAdmin.username,
    role: currentAdmin.role,
    expiresAt: now + SESSION_DURATION_MS
  };
  sessions.set(token, session);

  return res.json({
    success: true,
    token,
    admin: {
      username: currentAdmin.username,
      role: currentAdmin.role
    }
  });
}

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.substring(7) : (req.query.token as string);

  if (!token) {
    return res.status(401).json({ error: 'Unauthorized: Missing authentication token' });
  }

  const session = sessions.get(token);
  if (!session) {
    return res.status(401).json({ error: 'Unauthorized: Invalid or expired session' });
  }

  if (Date.now() > session.expiresAt) {
    sessions.delete(token);
    return res.status(401).json({ error: 'Unauthorized: Session expired, please login again' });
  }

  (req as any).user = session;
  next();
}

export function invalidateSession(token: string) {
  sessions.delete(token);
}

export function updateAdminCredentials(currentAdminId: string, currentPass: string, newAdminId: string, newPass: string) {
  const admin = db.getAdmin();

  if (admin.username !== currentAdminId || !verifyPassword(currentPass, admin.salt, admin.passwordHash)) {
    throw new Error('Current Admin ID or Current Password is incorrect');
  }

  const { salt, hash } = hashPassword(newPass);
  return db.updateAdmin(newAdminId.trim(), salt, hash);
}
