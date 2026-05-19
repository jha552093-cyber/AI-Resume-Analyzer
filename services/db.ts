import fs from 'fs';
import path from 'path';

export interface User {
  id: string;
  email: string;
  name?: string;
  passwordHash: string;
  createdAt: string;
}

export interface Resume {
  id: string;
  userId: string;
  title: string;
  fileName: string;
  fileType: string;
  content: string;
  structuredData: string; // JSON string
  createdAt: string;
}

export interface Analysis {
  id: string;
  resumeId: string;
  atsScore: number;
  formattingScore: number;
  keywordScore: number;
  readabilityScore: number;
  feedback: string; // JSON string
  createdAt: string;
}

export interface JobMatch {
  id: string;
  resumeId: string;
  jobTitle: string;
  company?: string;
  description: string;
  matchScore: number;
  missingKeywords: string; // JSON string
  aiTips: string; // JSON string
  createdAt: string;
}

const DB_DIR = path.join(process.cwd(), 'database');
const DB_FILE = path.join(DB_DIR, 'db.json');

const uuid = () => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
};

function ensureDb() {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({
      users: [],
      resumes: [],
      analyses: [],
      jobMatches: []
    }, null, 2));
  }
}

function readDb() {
  ensureDb();
  try {
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (e) {
    return { users: [], resumes: [], analyses: [], jobMatches: [] };
  }
}

function writeDb(data: any) {
  ensureDb();
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

export const db = {
  users: {
    create: async (data: Omit<User, 'id' | 'createdAt'>) => {
      const dbData = readDb();
      const newUser: User = {
        id: uuid(),
        createdAt: new Date().toISOString(),
        ...data
      };
      dbData.users.push(newUser);
      writeDb(dbData);
      return newUser;
    },
    findUnique: async (email: string) => {
      const dbData = readDb();
      return dbData.users.find((u: User) => u.email.toLowerCase() === email.toLowerCase()) || null;
    },
    findById: async (id: string) => {
      const dbData = readDb();
      return dbData.users.find((u: User) => u.id === id) || null;
    }
  },
  resumes: {
    create: async (data: Omit<Resume, 'id' | 'createdAt'>) => {
      const dbData = readDb();
      const newResume: Resume = {
        id: uuid(),
        createdAt: new Date().toISOString(),
        ...data
      };
      dbData.resumes.push(newResume);
      writeDb(dbData);
      return newResume;
    },
    findMany: async (userId: string) => {
      const dbData = readDb();
      return dbData.resumes.filter((r: Resume) => r.userId === userId);
    },
    findUnique: async (id: string) => {
      const dbData = readDb();
      return dbData.resumes.find((r: Resume) => r.id === id) || null;
    },
    delete: async (id: string) => {
      const dbData = readDb();
      const initialLength = dbData.resumes.length;
      dbData.resumes = dbData.resumes.filter((r: Resume) => r.id !== id);
      dbData.analyses = dbData.analyses.filter((a: Analysis) => a.resumeId !== id);
      dbData.jobMatches = dbData.jobMatches.filter((jm: JobMatch) => jm.resumeId !== id);
      writeDb(dbData);
      return dbData.resumes.length < initialLength;
    }
  },
  analyses: {
    create: async (data: Omit<Analysis, 'id' | 'createdAt'>) => {
      const dbData = readDb();
      const newAnalysis: Analysis = {
        id: uuid(),
        createdAt: new Date().toISOString(),
        ...data
      };
      dbData.analyses.push(newAnalysis);
      writeDb(dbData);
      return newAnalysis;
    },
    findMany: async (resumeId: string) => {
      const dbData = readDb();
      return dbData.analyses.filter((a: Analysis) => a.resumeId === resumeId);
    },
    findLatest: async (resumeId: string) => {
      const dbData = readDb();
      const list = dbData.analyses.filter((a: Analysis) => a.resumeId === resumeId);
      if (list.length === 0) return null;
      return list.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0];
    }
  },
  jobMatches: {
    create: async (data: Omit<JobMatch, 'id' | 'createdAt'>) => {
      const dbData = readDb();
      const newMatch: JobMatch = {
        id: uuid(),
        createdAt: new Date().toISOString(),
        ...data
      };
      dbData.jobMatches.push(newMatch);
      writeDb(dbData);
      return newMatch;
    },
    findMany: async (resumeId: string) => {
      const dbData = readDb();
      return dbData.jobMatches.filter((jm: JobMatch) => jm.resumeId === resumeId);
    },
    findLatest: async (resumeId: string) => {
      const dbData = readDb();
      const list = dbData.jobMatches.filter((jm: JobMatch) => jm.resumeId === resumeId);
      if (list.length === 0) return null;
      return list.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0];
    }
  }
};
