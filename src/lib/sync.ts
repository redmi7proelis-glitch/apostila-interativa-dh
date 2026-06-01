import { UserProgress } from '../types';
import { saveStudentProgressToDb, StudentDbRecord } from './firebase';

/**
 * Gets or initializes a unique student ID stored on this client device
 */
export const getStudentId = (): string => {
  let id = localStorage.getItem('dh_student_id');
  if (!id) {
    id = 'st_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 8);
    localStorage.setItem('dh_student_id', id);
  }
  return id;
};

/**
 * Gets or sets the student's name
 */
export const getStudentName = (): string => {
  return localStorage.getItem('dh_student_name') || 'Aluno Anônimo';
};

export const setStudentNameInStorage = (name: string) => {
  localStorage.setItem('dh_student_name', name.trim());
};

/**
 * Calculates current learning stats and pushes updates to Firestore
 */
export const syncProgressToFirestore = async (progress: UserProgress, totalSectionsCount: number) => {
  const studentId = getStudentId();
  const studentName = getStudentName();
  
  // 1. Calculate reading progress percentage
  const overallProgress = totalSectionsCount > 0 
    ? Math.min(100, Math.round((progress.viewedSections.length / totalSectionsCount) * 100))
    : 0;

  // 2. Count completed chapters
  const completedChaptersCount = progress.completedChapters.length;

  // 3. Compute average quiz scores across chapters
  const scoresArray = Object.values(progress.quizScores);
  let averageQuizScore = 0;
  if (scoresArray.length > 0) {
    const totalCorrect = scoresArray.reduce((acc, curr) => acc + curr.score, 0);
    const totalQuestions = scoresArray.reduce((acc, curr) => acc + curr.total, 0);
    averageQuizScore = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
  }

  // 4. Retrieve mock exam status
  const examScoreStr = localStorage.getItem('dh_exam_score');
  const examScore = examScoreStr !== null ? parseInt(examScoreStr, 10) : null;
  const passedExam = examScore !== null ? examScore >= 7 : false;

  // 5. Retrieve certificate delivery status
  const certificateIssued = localStorage.getItem('dh_certificate_issued') === 'true';

  // 6. Verification/Validation Hash Code
  const validationCode = 'VAL-' + studentId.replace('st_', '').substring(0, 8).toUpperCase();

  const record: Omit<StudentDbRecord, 'updatedAt'> = {
    id: studentId,
    name: studentName,
    overallProgress,
    completedChaptersCount,
    averageQuizScore,
    examScore,
    passedExam,
    certificateIssued,
    validationCode
  };

  try {
    await saveStudentProgressToDb(record);
    console.log("Progress successfully synced with database:", record);
  } catch (error) {
    console.error("Failed to sync progress with cloud database:", error);
  }
};
