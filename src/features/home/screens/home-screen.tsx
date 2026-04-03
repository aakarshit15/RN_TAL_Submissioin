import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MainTabParamList } from '@/navigation/types';
import { spacing } from '@/theme/spacing';
import { colors } from '@/theme/colors';
import { TopHeader } from '../components/top-header';
import { PracticeContextCard } from '../components/practice-context-card';
import { MeanderingList } from '../components/meandering-list';
import questionsData from '@/mock-data/questions.json';

type Props = NativeStackScreenProps<MainTabParamList, 'HomeTab'>;

/**
 * HomeScreen Component
 * 
 * Main home/practice screen displaying practice statistics, context info,
 * and a list of available interview questions. Users can expand questions,
 * view details, and navigate to session results/feedback screens.
 * 
 * @component
 * @returns {React.ReactElement} The rendered home screen with SafeAreaView
 */
export const HomeScreen = ({ navigation }: Props) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        
        <TopHeader streakCount={8} />

        <PracticeContextCard />

        <MeanderingList
          data={questionsData}
          expandedId={expandedId}
          onCardPress={(id) => {
            setExpandedId(prev => prev === id ? null : id);
          }}
          onFeedbackPress={(questionId) => {
            navigation.getParent()?.navigate('SessionResult', { questionId });
          }}
          onAIVsAIPress={(questionId) => {
            navigation.getParent()?.navigate('SessionResult', { questionId, initialTab: 'moments' });
          }}
        />

      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { 
    flex: 1, 
    backgroundColor: colors.background 
  },
  container: { 
    flex: 1, 
    position: 'relative' 
  },
});