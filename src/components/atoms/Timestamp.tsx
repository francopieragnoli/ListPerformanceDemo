import React from 'react';
import {Text, StyleSheet} from 'react-native';

interface TimestampProps {
  date: Date;
}

export const Timestamp: React.FC<TimestampProps> = ({date}) => {
  const formatTime = (dateValue: Date): string => {
    const hours = dateValue.getHours().toString().padStart(2, '0');
    const minutes = dateValue.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  return <Text style={styles.timestamp}>{formatTime(date)}</Text>;
};

const styles = StyleSheet.create({
  timestamp: {
    fontSize: 11,
    color: '#667781',
    marginTop: 2,
  },
});
