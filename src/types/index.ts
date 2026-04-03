export interface Question {
  id: string;
  questionNumber: number;
  companyId: string;
  companyName: string;
  companyLogoUrl: string;
  text: string;
  durationMinutes: number;
  completedTodayCount: number;
}

export interface KeyMoment {
  timestamp: string;
  description: string;
  type: 'positive' | 'negative';
}

export interface SmartSummary {
  whatWorkedWell: string[];
  overallTakeaways: string[];
}

export interface SessionResult {
  questionId: string;
  questionText: string;
  companyName: string;
  companyLogoUrl: string;
  smartSummary: SmartSummary;
  keyMoments: KeyMoment[];
  audioDurationSeconds: number;
}
