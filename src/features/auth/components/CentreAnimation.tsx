import React from 'react';
import { View, StyleSheet } from 'react-native';
import { VideoPlayer } from './VideoPlayer';
import { Logos } from './Logos';
import { TitleText } from './TitleText';

export const CentreAnimation = () => (
  <View style={styles.content}>
    <View style={styles.heroContainer}>
      <VideoPlayer />
      <Logos />
    </View>
    <TitleText />
  </View>
);

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroContainer: {
    width: 260,
    height: 260,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
});