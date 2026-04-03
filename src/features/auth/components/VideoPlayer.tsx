import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Video, ResizeMode } from 'expo-av';

export const VideoPlayer = () => (
  <View style={styles.videoWrapper}>
    <Video
      source={require('@assets/auth/welcome/videos/welcome-screen-video.mp4')}
      style={styles.videoElement}
      resizeMode={ResizeMode.COVER}
      shouldPlay
      isLooping={false}
      isMuted
    />
  </View>
);

const styles = StyleSheet.create({
  videoWrapper: {
    width: 240,
    height: 240,
    borderRadius: 120,
    overflow: 'hidden',
    backgroundColor: '#FFF1E6',
  },
  videoElement: {
    width: '100%',
    height: '100%',
  },
});
