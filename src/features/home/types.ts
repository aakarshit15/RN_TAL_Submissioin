import { Question } from '@/types';

export interface QuestionCardProps {
  question: Question;
  index: number;
  onPress: () => void;
  isExpanded: boolean;
  onFeedbackPress: (questionId: string) => void;
  onAIVsAIPress: (questionId: string) => void;
}

export interface MainCardProps {
  question: Question;
  theme: {
    cardBg: string;
    cardShadow: string;
    badgeBg: string;
    badgeShadow: string;
    text: string;
  };
}

export interface TopHeaderProps {
  onMenuPress?: () => void;
  streakCount?: number;
}

export interface ExpandedTooltipProps {
  question: Question;
  onFeedbackPress: (questionId: string) => void;
  onAIVsAIPress: (questionId: string) => void;
}

export interface MilestoneBannerProps {
  completedCount: number;
  questionNumber: number;
}

export interface PracticeContextCardProps {
  onPress?: () => void;
  icon?: string;
  subtitle?: string;
  title?: string;
}

export interface OutlinedNumberProps {
  number: number;
}

export interface MeanderingListProps {
  data: Question[];
  expandedId: string | null;
  onCardPress: (id: string) => void;
  onFeedbackPress: (questionId: string) => void;
  onAIVsAIPress: (questionId: string) => void;
}
