import { SessionResult } from '@/types';
import sessionResultsData from '@/mock-data/session-result.json';
import { DEFAULTS } from '@/constants';

/**
 * Retrieves a session result by question ID
 * 
 * @param questionId - The ID of the question to retrieve results for
 * @returns The session result for the given question ID, or the default first result
 */
export const getSessionResultByQuestionId = (
  questionId: string = DEFAULTS.DEFAULT_QUESTION_ID
): SessionResult => {
  const result = (sessionResultsData as SessionResult[]).find(
    (item) => item.questionId === questionId
  );

  // Return the found result, or fallback to the first result
  return result || (sessionResultsData as SessionResult[])[0];
};

/**
 * Checks if a session result exists for the given question ID
 * 
 * @param questionId - The ID of the question to check
 * @returns True if session result exists, false otherwise
 */
export const sessionResultExists = (questionId: string): boolean => {
  return (sessionResultsData as SessionResult[]).some(
    (item) => item.questionId === questionId
  );
};

/**
 * Retrieves all available session results
 * 
 * @returns Array of all session results
 */
export const getAllSessionResults = (): SessionResult[] => {
  return sessionResultsData as SessionResult[];
};

/**
 * Retrieves the total count of available session results
 * 
 * @returns The number of available session results
 */
export const getSessionResultCount = (): number => {
  return (sessionResultsData as SessionResult[]).length;
};
