import React, {useMemo, useCallback, useState, useRef, useEffect} from 'react';
import {View, StyleSheet, Dimensions} from 'react-native';
import {RecyclerListView, DataProvider, LayoutProvider} from 'recyclerlistview';
import {MOCK_MESSAGES} from '../data/mockMessages';
import {Message} from '../types/message.types';
import {MessageItem} from '../components/molecules';
import {PerformanceMonitor} from '../components/organisms';

const {width} = Dimensions.get('window');

const ViewTypes = {
  USER_TEXT: 0,
  USER_IMAGE: 1,
  CONTACT_TEXT: 2,
  CONTACT_IMAGE: 3,
};

// Função para estimar altura baseada no comprimento do texto
const estimateTextHeight = (text: string): number => {
  const baseHeight = 60; // Altura base (padding + timestamp + metadata)
  const charsPerLine = 35; // Caracteres aproximados por linha
  const lineHeight = 20; // Altura de cada linha de texto
  const lines = Math.ceil(text.length / charsPerLine);
  return baseHeight + (lines * lineHeight);
};

// Função para obter altura estimada de uma mensagem
const getEstimatedHeight = (message: Message): number => {
  if (message.type === 'image') {
    return 220; // Altura fixa para imagens
  }
  return Math.max(70, Math.min(estimateTextHeight(message.text), 250)); // Min 70px, Max 250px
};

const RecyclerListViewScreen: React.FC = () => {
  const [messages] = useState(MOCK_MESSAGES);
  const listRef = useRef<any>(null);

  // DataProvider memoizado com dados normais (sem inverter)
  const dataProvider = useMemo(
    () =>
      new DataProvider((r1, r2) => {
        return r1.id !== r2.id;
      }).cloneWithRows(messages),
    [messages],
  );

  // LayoutProvider memoizado com cálculo dinâmico de altura
  const layoutProvider = useMemo(
    () =>
      new LayoutProvider(
        index => {
          const message = messages[index];
          if (message.sender === 'user') {
            return message.type === 'image'
              ? ViewTypes.USER_IMAGE
              : ViewTypes.USER_TEXT;
          } else {
            return message.type === 'image'
              ? ViewTypes.CONTACT_IMAGE
              : ViewTypes.CONTACT_TEXT;
          }
        },
        (type, dim, index) => {
          const message = messages[index];
          dim.width = width;

          if (type === ViewTypes.USER_IMAGE || type === ViewTypes.CONTACT_IMAGE) {
            // Altura fixa para imagens
            dim.height = 220;
          } else {
            // Altura dinâmica baseada no comprimento do texto
            dim.height = getEstimatedHeight(message);
          }
        },
      ),
    [messages],
  );

  // rowRenderer memoizado para evitar re-renders
  const rowRenderer = useCallback((type: string | number, data: Message) => {
    return <MessageItem message={data} />;
  }, []);

  // Handler para scroll no topo (carregar mensagens antigas)
  const handleEndReached = useCallback(() => {
    console.log('Loading older messages...');
    // Aqui você carregaria mensagens mais antigas do servidor
    // setMessages(prev => [...olderMessages, ...prev]);
  }, []);

  // Scroll para o final ao montar (última mensagem)
  useEffect(() => {
    setTimeout(() => {
      if (listRef.current && messages.length > 0) {
        listRef.current.scrollToIndex(messages.length - 1, false);
      }
    }, 100);
  }, [messages.length]);

  return (
    <View style={styles.container}>
      <PerformanceMonitor listType="RecyclerListView" />
      <RecyclerListView
        ref={listRef}
        dataProvider={dataProvider}
        layoutProvider={layoutProvider}
        rowRenderer={rowRenderer}
        // Chat pattern - dados normais, scroll manual para o final
        // Otimizações de performance
        canChangeSize={true}
        renderAheadOffset={500}
        initialRenderIndex={messages.length - 1}
        // Pagination - scroll para o topo para mensagens antigas
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.1}
        // Estilo
        style={styles.list}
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
  list: {
    flex: 1,
  },
  listContent: {
    paddingVertical: 8,
  },
});

export default RecyclerListViewScreen;
