import React, {useCallback, useState, useRef, useEffect} from 'react';
import {View, StyleSheet} from 'react-native';
import {FlashList} from '@shopify/flash-list';
import {MOCK_MESSAGES} from '../data/mockMessages';
import {Message} from '../types/message.types';
import {MessageItem} from '../components/molecules';
import {PerformanceMonitor} from '../components/organisms';

const FlashListScreen: React.FC = () => {
  const [messages] = useState(MOCK_MESSAGES);
  const listRef = useRef<any>(null);

  // Memoize renderItem para evitar re-criação
  const renderItem = useCallback(({item}: {item: Message}) => {
    return <MessageItem message={item} />;
  }, []);

  // keyExtractor estável
  const keyExtractor = useCallback((item: Message) => item.id, []);

  // getItemType para otimização de reciclagem
  const getItemType = useCallback((item: Message) => {
    return `${item.sender}-${item.type}`;
  }, []);

  // Simula carregar mensagens antigas (scroll para cima)
  const loadOlderMessages = useCallback(() => {
    console.log('Loading older messages...');
    // Aqui você carregaria mensagens mais antigas do servidor
    // setMessages(prev => [...olderMessages, ...prev]);
  }, []);

  // Scroll para o final ao montar (última mensagem)
  useEffect(() => {
    setTimeout(() => {
      listRef.current?.scrollToEnd({animated: false});
    }, 100);
  }, []);

  return (
    <View style={styles.container}>
      <PerformanceMonitor listType="FlashList" />
      <FlashList
        ref={listRef}
        data={messages}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        getItemType={getItemType}
        // Smart pagination - scroll para o topo para carregar mensagens antigas
        onEndReachedThreshold={0.1}
        onEndReached={loadOlderMessages}
        // Otimizações de performance
        drawDistance={500}
        // Estilo
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ECE5DD',
  },
  listContent: {
    paddingVertical: 8,
  },
});

export default FlashListScreen;
