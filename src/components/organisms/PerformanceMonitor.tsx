import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet} from 'react-native';

interface PerformanceMonitorProps {
  listType: string;
}

export const PerformanceMonitor: React.FC<PerformanceMonitorProps> = ({listType}) => {
  const [fps, setFps] = useState<number>(60);
  const [frameCount, setFrameCount] = useState<number>(0);

  useEffect(() => {
    let lastTime = Date.now();
    let frames = 0;
    let animationId: number;

    const measureFPS = () => {
      frames++;
      const currentTime = Date.now();
      const elapsed = currentTime - lastTime;

      if (elapsed >= 1000) {
        setFps(Math.round((frames * 1000) / elapsed));
        setFrameCount(prev => prev + frames);
        frames = 0;
        lastTime = currentTime;
      }

      animationId = requestAnimationFrame(measureFPS);
    };

    animationId = requestAnimationFrame(measureFPS);

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);

  const getFpsColor = () => {
    if (fps >= 55) return '#4CAF50';
    if (fps >= 40) return '#FF9800';
    return '#F44336';
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>{listType}</Text>
        <View style={styles.metricsRow}>
          <View style={styles.metric}>
            <Text style={[styles.value, {color: getFpsColor()}]}>{fps}</Text>
            <Text style={styles.unit}>FPS</Text>
          </View>
          <View style={styles.metric}>
            <Text style={styles.value}>{frameCount}</Text>
            <Text style={styles.unit}>Frames</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 60,
    right: 16,
    zIndex: 1000,
  },
  card: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderRadius: 8,
    padding: 12,
    minWidth: 140,
  },
  label: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  metric: {
    alignItems: 'center',
  },
  value: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  unit: {
    fontSize: 10,
    color: '#aaa',
    marginTop: 2,
  },
});
