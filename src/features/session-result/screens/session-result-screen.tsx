import React, { useState, useMemo } from 'react';
import { SafeAreaView, StyleSheet, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/types';
import { SessionResult } from '@/types';
import { colors } from '@/theme/colors';
import { getSessionResultByQuestionId, sessionResultExists } from '@/services/session-result.service';

// Import components
import { MainQuestion } from '../components/main-question';
import { Analysis } from '../components/analysis';

type Props = NativeStackScreenProps<RootStackParamList, 'SessionResult'>;

/**
 * SessionResultScreen Component
 * 
 * Displays detailed feedback and analysis for a specific interview practice session.
 * Shows the original question with company details, and provides two tabbed views:
 * - Summary: Smart summary with "What Worked Well" and "Overall Takeaways"
 * - Key Moments: Highlights specific moments from the interview with timestamps
 * 
 * Navigation parameter:
 * - questionId: The ID of the question to display results for (defaults to 'q1')
 * 
 * @component
 * @returns {React.ReactElement} The rendered session result screen
 */
export const SessionResultScreen = ({ navigation, route }: Props) => {
  const initialTab = route.params?.initialTab || 'summary';
  const [activeTab, setActiveTab] = useState<'summary' | 'moments'>(initialTab);

  // Get questionId from route params, default to 'q1'
  const questionId = route.params?.questionId || 'q1';

  // Fetch the corresponding session result using the service
  const sessionData = useMemo(() => {
    if (!sessionResultExists(questionId)) {
      Alert.alert('Session not found', `No session data found for question ${questionId}`);
    }
    return getSessionResultByQuestionId(questionId);
  }, [questionId]);

  return (
    <SafeAreaView style={styles.safeArea}>
      
      <MainQuestion 
        questionText={sessionData.questionText}
        companyName={sessionData.companyName}
        companyLogoUrl={sessionData.companyLogoUrl}
        onClosePress={() => navigation.goBack()}
      />

      <Analysis
        activeTab={activeTab}
        onTabChange={setActiveTab}
        whatWorkedWellItems={sessionData.smartSummary.whatWorkedWell}
        overallTakeawaysItems={sessionData.smartSummary.overallTakeaways}
        durationSeconds={sessionData.audioDurationSeconds}
        moments={sessionData.keyMoments}
      />
      
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { 
    flex: 1, 
    backgroundColor: colors.backgroundFeedback,
  },
});