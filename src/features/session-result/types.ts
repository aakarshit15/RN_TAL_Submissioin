export interface Moment {
  timestamp: string;
  description: string;
}

export interface AnalysisProps {
  activeTab: 'summary' | 'moments';
  onTabChange: (tab: 'summary' | 'moments') => void;
  whatWorkedWellItems: string[];
  overallTakeawaysItems: string[];
  durationSeconds: number;
  moments: Moment[];
}

export interface KeyMomentsProps {
  moments: Moment[];
}

export interface KeyMomentsSectionProps {
  durationSeconds: number;
  moments: Moment[];
}

export interface KeyMomentProps {
  timestamp: string;
  description: string;
}

export interface GreenQuestionCardProps {
  questionText: string;
  companyName: string;
  companyLogoUrl: string;
}

export interface WhatWorkedWellProps {
  items: string[];
}

export interface CloseButtonProps {
  onPress: () => void;
}

export interface MainQuestionProps {
  questionText: string;
  companyName: string;
  companyLogoUrl: string;
  onClosePress: () => void;
}

export interface TabRowsProps {
  activeTab: 'summary' | 'moments';
  onTabChange: (tab: 'summary' | 'moments') => void;
}

export interface OverallTakeawaysProps {
  items: string[];
}

export interface MockAudioPlayerProps {
  durationSeconds: number;
}

export interface RowProps {
  text: string;
}

export interface SmartSummaryProps {
  whatWorkedWellItems: string[];
  overallTakeawaysItems: string[];
}
