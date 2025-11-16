import React, {useCallback, useMemo, useState} from 'react';
import {View, StyleSheet, FlatList} from 'react-native';
import {MOCK_MESSAGES} from '../data/mockMessages';
import {Message} from '../types/message.types';
import {MessageItem} from '../components/molecules';
import {PerformanceMonitor} from '../components/organisms';

const LegendListScreen: React.FC = () => {
  const [messages] = useState(MOCK_MESSAGES);

  // Memoize renderItem para evitar re-criação
  const renderItem = useCallback(({item}: {item: Message}) => {
    return <MessageItem message={item} />;
  }, []);

  // keyExtractor estável
  const keyExtractor = useCallback((item: Message) => item.id, []);

  // Simula carregar mensagens antigas
  const loadOlderMessages = useCallback(() => {
    console.log('Loading older messages...');
    // Aqui você carregaria mensagens mais antigas do servidor
    // setMessages(prev => [...olderMessages, ...prev]);
  }, []);

  // Dados invertidos para exibição correta (mais recente embaixo)
  const invertedMessages = useMemo(() => [...messages].reverse(), [messages]);

  return (
    <View style={styles.container}>
      <PerformanceMonitor listType="FlatList" />
      <FlatList
        data={invertedMessages}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        // Chat pattern - inverted list
        inverted // Lista invertida: mensagens recentes embaixo, scroll UP = antigas
        // Smart pagination - scroll UP para carregar mensagens antigas
        onEndReachedThreshold={0.1}
        onEndReached={loadOlderMessages}
        // Mantém posição ao carregar mais mensagens
        maintainVisibleContentPosition={{
          minIndexForVisible: 0,
        }}
        // Otimizações de performance
        removeClippedSubviews={true}
        initialNumToRender={15}
        maxToRenderPerBatch={10}
        windowSize={11}
        updateCellsBatchingPeriod={50}
        // Estilo
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={true}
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

export default LegendListScreen;
