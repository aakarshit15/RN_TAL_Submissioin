import React from 'react';
import { View, StyleSheet } from 'react-native';
import { MockAudioPlayer } from './mock-audio-player';
import { KeyMoments } from './key-moments';
import { Moment, KeyMomentsSectionProps } from '../types';

export const KeyMomentsSection: React.FC<KeyMomentsSectionProps> = ({ 
  durationSeconds,
  moments 
}) => {
  return (
    <View style={styles.momentsTab}>
      <MockAudioPlayer durationSeconds={durationSeconds} />
      <KeyMoments moments={moments} />
    </View>
  );
};

const styles = StyleSheet.create({
  momentsTab: {
    paddingBottom: 40,
  },
});
