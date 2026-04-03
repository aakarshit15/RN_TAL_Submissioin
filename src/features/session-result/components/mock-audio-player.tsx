import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Text } from '@/components/ui/text';
import { MockAudioPlayerProps } from '../types';

const formatTime = (totalSeconds: number) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};

export const MockAudioPlayer: React.FC<MockAudioPlayerProps> = ({ durationSeconds }) => {
  return (
    <View style={styles.audioPlayerContainer}>
      
      {/* Play Button */}
      <View style={styles.playButtonCircle}>
        <Image 
          source={require('@assets/session-result/key-moments/icons/play-button.png')} 
          style={styles.playIcon} 
          contentFit="contain" 
        />
      </View>

      {/* Controls & Track */}
      <View style={styles.audioControls}>
        <Text style={styles.audioTitle}>Mock Interview</Text>
        
        {/* The View-Stacked Progress Bar */}
        <View style={styles.progressBarWrapper}>
          <View style={styles.progressTrack} />
          <View style={styles.progressFill}>
            <View style={styles.progressThumb} />
          </View>
        </View>

        {/* Timestamps */}
        <View style={styles.timeRow}>
          <Text style={styles.timeText}>00:00</Text>
          <Text style={styles.timeText}>{formatTime(durationSeconds)}</Text>
        </View>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  audioPlayerContainer: {
    backgroundColor: '#FEEDE2',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  playButtonCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  playIcon: {
    width: 20,
    height: 20,
    marginLeft: 4,
  },
  audioControls: {
    flex: 1,
    marginLeft: 16,
  },
  audioTitle: {
    color: '#E05D14',
    fontWeight: '600',
    fontSize: 14,
    marginBottom: 8,
  },
  
  // Progress Bar Styles
  progressBarWrapper: {
    height: 16,
    justifyContent: 'center',
    position: 'relative',
    marginBottom: 4,
  },
  progressTrack: {
    width: '100%',
    height: 6,
    backgroundColor: '#F5CBAF',
    borderRadius: 3,
  },
  progressFill: {
    position: 'absolute',
    left: 0,
    width: '40%',
    height: 6,
    backgroundColor: '#F05800',
    borderRadius: 3,
  },
  progressThumb: {
    position: 'absolute',
    right: -6,
    top: -3,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#F05800',
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeText: {
    fontSize: 12,
    color: '#8A8A8E',
    fontWeight: '500',
  },
});
