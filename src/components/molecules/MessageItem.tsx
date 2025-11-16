import React from 'react';
import {View, StyleSheet} from 'react-native';
import {Message} from '../../types/message.types';
import {MessageBubble, Timestamp, StatusIcon} from '../atoms';

interface MessageItemProps {
  message: Message;
}

// Função de comparação customizada para otimizar re-renders
const areMessagesEqual = (
  prevProps: MessageItemProps,
  nextProps: MessageItemProps,
): boolean => {
  // Compara apenas o ID da mensagem para determinar igualdade
  // Isso evita re-renders desnecessários quando o array é recriado
  return prevProps.message.id === nextProps.message.id &&
         prevProps.message.status === nextProps.message.status;
};

const MessageItemComponent: React.FC<MessageItemProps> = ({message}) => {
  const isUser = message.sender === 'user';

  return (
    <View style={[styles.container, isUser && styles.userContainer]}>
      <MessageBubble
        text={message.text}
        isUser={isUser}
        type={message.type}
        imageUrl={message.imageUrl}
      />
      <View style={[styles.metadata, isUser && styles.userMetadata]}>
        <Timestamp date={message.timestamp} />
        {isUser && <StatusIcon status={message.status} />}
      </View>
    </View>
  );
};

// Display name para debugging
MessageItemComponent.displayName = 'MessageItem';

// Exportar componente memoizado com comparação customizada
export const MessageItem = React.memo(MessageItemComponent, areMessagesEqual);

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    alignItems: 'flex-start',
  },
  userContainer: {
    alignItems: 'flex-end',
  },
  metadata: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    paddingHorizontal: 4,
  },
  userMetadata: {
    justifyContent: 'flex-end',
  },
});
