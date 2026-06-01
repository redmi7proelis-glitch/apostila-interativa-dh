import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, User } from 'firebase/auth';
import { getFirestore, doc, setDoc, getDoc, getDocs, collection, query, limit, getDocFromServer } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Firestore & Auth
export const db = getFirestore(app);
export const auth = getAuth(app);

// Authentication Provider with scopes
export const provider = new GoogleAuthProvider();
// Required Workspace Scopes
provider.addScope('https://www.googleapis.com/auth/spreadsheets');
provider.addScope('https://www.googleapis.com/auth/drive.file');

// Flag to track sign-in state
let isSigningIn = false;
// Memory-cached access token
let cachedAccessToken: string | null = null;

// Diagnostic Connection Validation (as requested by skill rules)
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test_connection', 'ping'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn("Firestore Connection Test: Client appears offline.");
    }
  }
}
testConnection();

// Structured Firestore error logger and parser
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

/**
 * Initialize Authentication State Listener
 */
export const initAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(auth, async (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        if (onAuthSuccess) onAuthSuccess(user, cachedAccessToken);
      } else if (!isSigningIn) {
        cachedAccessToken = null;
        if (onAuthFailure) onAuthFailure();
      }
    } else {
      cachedAccessToken = null;
      if (onAuthFailure) onAuthFailure();
    }
  });
};

/**
 * Executes a popup sign in for the Admin/Teacher
 */
export const googleSignIn = async (): Promise<{ user: User; accessToken: string } | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Failed to get access token from Firebase Auth');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } catch (error: any) {
    console.error('Sign in error:', error);
    throw error;
  } finally {
    isSigningIn = false;
  }
};

/**
 * Helper to retrieve stored cached access token
 */
export const getAccessToken = async (): Promise<string | null> => {
  return cachedAccessToken;
};

/**
 * Sign Out
 */
export const logoutUser = async () => {
  await auth.signOut();
  cachedAccessToken = null;
};

/**
 * Core interface for Student Progress saved to database
 */
export interface StudentDbRecord {
  id: string; // unique student device-generated id
  name: string; // full name typed
  overallProgress: number; // percentage of sections read (0-100)
  completedChaptersCount: number; // completed chapters out of 8
  averageQuizScore: number; // avg percent of chapter quizzes
  examScore: number | null; // simulated mock score (0-10 or null)
  passedExam: boolean; // meets 70% passing grade
  certificateIssued: boolean; // has visualized certificate
  validationCode: string; // unique certificate verification hash
  updatedAt: string; // iso string
}

/**
 * Saves or updates student progress record inside Firestore database
 */
export const saveStudentProgressToDb = async (record: Omit<StudentDbRecord, 'updatedAt'>) => {
  const collectionPath = 'student_progress';
  const docRef = doc(db, collectionPath, record.id);
  const fullRecord: StudentDbRecord = {
    ...record,
    updatedAt: new Date().toISOString()
  };
  try {
    await setDoc(docRef, fullRecord);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `${collectionPath}/${record.id}`);
  }
};

/**
 * Fetches all student progress records from Firestore
 */
export const getAllStudentRecordsFromDb = async (): Promise<StudentDbRecord[]> => {
  const collectionPath = 'student_progress';
  try {
    const q = query(collection(db, collectionPath));
    const snapshot = await getDocs(q);
    const records: StudentDbRecord[] = [];
    snapshot.forEach((doc) => {
      records.push(doc.data() as StudentDbRecord);
    });
    return records;
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, collectionPath);
    return [];
  }
};
