import React from 'react';
import { View, StyleSheet } from 'react-native';

export const GlossOverlay = () => (
  <View style={styles.glossContainer} pointerEvents="none">
    <View style={[styles.glossStripe, { left: '10%', width: 35 }]} />
    <View style={[styles.glossStripe, { left: '50%', width: 15 }]} />
    <View style={[styles.glossStripe, { left: '80%', width: 25 }]} />
  </View>
);

const styles = StyleSheet.create({
  glossContainer: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.35,
  },
  glossStripe: {
    position: 'absolute',
    top: -50,
    bottom: -50,
    backgroundColor: '#FFF',
    transform: [{ rotate: '330deg' }],
  },
});
