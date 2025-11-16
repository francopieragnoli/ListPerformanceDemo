import React from 'react';
import {View, StyleSheet} from 'react-native';

interface StatusIconProps {
  status?: 'sent' | 'delivered' | 'read';
}

export const StatusIcon: React.FC<StatusIconProps> = ({status}) => {
  if (!status) {
    return null;
  }

  return (
    <View style={styles.container}>
      {status === 'sent' && <View style={styles.singleCheck} />}
      {status === 'delivered' && (
        <View style={styles.doubleCheck}>
          <View style={[styles.check, styles.checkLeft]} />
          <View style={[styles.check, styles.checkRight]} />
        </View>
      )}
      {status === 'read' && (
        <View style={styles.doubleCheck}>
          <View style={[styles.check, styles.checkLeft, styles.readCheck]} />
          <View style={[styles.check, styles.checkRight, styles.readCheck]} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginLeft: 4,
  },
  singleCheck: {
    width: 12,
    height: 6,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: '#667781',
    transform: [{rotate: '-45deg'}],
  },
  doubleCheck: {
    flexDirection: 'row',
    width: 16,
  },
  check: {
    width: 8,
    height: 5,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: '#667781',
    transform: [{rotate: '-45deg'}],
  },
  checkLeft: {
    marginRight: -4,
  },
  checkRight: {
    marginLeft: 2,
  },
  readCheck: {
    borderColor: '#53bdeb',
  },
});
