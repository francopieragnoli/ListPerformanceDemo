import React, {useCallback, useState, useRef, useEffect} from 'react';
import {View, StyleSheet} from 'react-native';
import {LegendList, LegendListRenderItemProps} from '@legendapp/list';
import {MOCK_MESSAGES} from '../data/mockMessages';
import {Message} from '../types/message.types';
import {MessageItem} from '../components/molecules';
import {PerformanceMonitor} from '../components/organisms';

const LegendListInvertedScreen: React.FC = () => {
  const [messages] = useState(MOCK_MESSAGES);
  const listRef = useRef<any>(null);

  // Memoize renderItem para evitar re-criação
  const renderItem = useCallback(({item}: LegendListRenderItemProps<Message>) => {
    return <MessageItem message={item} />;
  }, []);

  // keyExtractor estável
  const keyExtractor = useCallback((item: Message) => item.id, []);

  // Handler para carregar mensagens antigas
  const handleEndReached = useCallback(() => {
    console.log('Loading older messages...');
    // Aqui você carregaria mensagens mais antigas do servidor
    // setMessages(prev => [...olderMessages, ...prev]);
  }, []);

  // Scroll para o final ao montar (última mensagem)
  useEffect(() => {
    setTimeout(() => {
      listRef.current?.scrollToEnd?.({animated: false});
    }, 100);
  }, []);

  return (
    <View style={styles.container}>
      <PerformanceMonitor listType="Legend List" />
      <LegendList
        ref={listRef}
        data={messages}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        // Chat pattern - scroll manual para o final
        // Otimizações de performance
        recycleItems={true}
        drawDistance={500}
        maintainVisibleContentPosition
        // Pagination - scroll para o topo para mensagens antigas
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.1}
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

export default LegendListInvertedScreen;
