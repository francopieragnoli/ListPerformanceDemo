import React from 'react';
import {View, Text, StyleSheet, Image} from 'react-native';

interface MessageBubbleProps {
  text: string;
  isUser: boolean;
  type: 'text' | 'image';
  imageUrl?: string;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  text,
  isUser,
  type,
  imageUrl,
}) => {
  return (
    <View
      style={[
        styles.bubble,
        isUser ? styles.userBubble : styles.contactBubble,
      ]}>
      {type === 'image' && imageUrl && (
        <Image source={{uri: imageUrl}} style={styles.image} />
      )}
      <Text style={[styles.text, isUser ? styles.userText : styles.contactText]}>
        {text}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  bubble: {
    maxWidth: '75%',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginVertical: 2,
  },
  userBubble: {
    backgroundColor: '#DCF8C6',
    alignSelf: 'flex-end',
    borderBottomRightRadius: 2,
  },
  contactBubble: {
    backgroundColor: '#FFFFFF',
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 2,
  },
  text: {
    fontSize: 15,
    lineHeight: 20,
  },
  userText: {
    color: '#000',
  },
  contactText: {
    color: '#000',
  },
  image: {
    width: 200,
    height: 150,
    borderRadius: 4,
    marginBottom: 4,
  },
});
