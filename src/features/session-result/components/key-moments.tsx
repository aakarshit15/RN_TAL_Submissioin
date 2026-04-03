import React from 'react';
import { View, StyleSheet } from 'react-native';
import { KeyMoment } from './key-moment';
import { Moment, KeyMomentsProps } from '../types';

export const KeyMoments: React.FC<KeyMomentsProps> = ({ moments }) => {
  return (
    <View style={styles.highlightsList}>
      {moments.map((moment, index) => (
        <KeyMoment 
          key={`moment-${index}`}
          timestamp={moment.timestamp}
          description={moment.description}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  highlightsList: {
    width: '100%',
  },
});
