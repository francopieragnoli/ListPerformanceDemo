# Performance Optimizations Guide

Todas as listas foram otimizadas seguindo as melhores práticas de performance do React Native.

## 🚀 Otimizações Implementadas

### 1. **Memoização de Callbacks** (`useCallback`)

Todos os `renderItem`, `keyExtractor` e funções auxiliares foram memoizados para evitar re-criações desnecessárias a cada render.

```typescript
// ✅ OTIMIZADO
const renderItem = useCallback(({item}: {item: Message}) => {
  return <MessageItem message={item} />;
}, []);

const keyExtractor = useCallback((item: Message) => item.id, []);
```

**Benefício**: Evita re-criação de funções, reduzindo garbage collection e melhorando performance.

---

### 2. **Memoização de Dados** (`useMemo`)

Arrays invertidos são memoizados para evitar recriação a cada render.

```typescript
// ✅ OTIMIZADO
const invertedMessages = useMemo(() => [...MOCK_MESSAGES].reverse(), []);
```

**Benefício**: O array é criado apenas uma vez, não a cada render.

---

### 3. **Padrão Invertido**

Todas as listas usam o padrão invertido (mensagens mais recentes no topo), comum em apps de chat.

```typescript
// FlashList, FlatList - inverte os dados
const invertedMessages = useMemo(() => [...MOCK_MESSAGES].reverse(), []);

// RecyclerListView - usa isInverted
<RecyclerListView isInverted />

// Legend List - usa alignItemsAtEnd
<LegendList alignItemsAtEnd maintainScrollAtEnd />
```

**Benefício**: Melhor UX para chat, mensagens novas sempre visíveis.

---

### 4. **removeClippedSubviews** (FlatList)

Remove views fora da viewport do rendering tree.

```typescript
<FlatList
  removeClippedSubviews={true}
  // ...
/>
```

**Benefício**: Reduz drasticamente o número de views na árvore de renderização.

---

### 5. **KeyExtractor Estável**

IDs únicos e estáveis para cada item.

```typescript
keyExtractor={(item: Message) => item.id}
```

**Benefício**: React identifica exatamente quais items mudaram, evitando re-renders desnecessários.

---

### 6. **Otimização de Renderização Inicial**

Controla quantos items são renderizados inicialmente.

```typescript
// FlatList
<FlatList
  initialNumToRender={15}
  maxToRenderPerBatch={10}
  windowSize={11}
  updateCellsBatchingPeriod={50}
/>
```

**Parâmetros**:
- `initialNumToRender`: 15 items iniciais (balanceio entre velocidade e blank screens)
- `maxToRenderPerBatch`: 10 items por lote durante scroll
- `windowSize`: 11 telas de altura renderizadas (5.5 acima + 5.5 abaixo)
- `updateCellsBatchingPeriod`: 50ms entre atualizações de células

---

### 7. **getItemLayout** (FlatList)

Fornece altura pré-calculada para melhor performance.

```typescript
const getItemLayout = useCallback(
  (_: any, index: number) => ({
    length: 80,
    offset: 80 * index,
    index,
  }),
  [],
);
```

**Benefício**: FlatList sabe exatamente onde cada item está sem precisar medir, permitindo scroll instantâneo para qualquer posição.

---

### 8. **Memoização Customizada do MessageItem**

Componente com comparação customizada para evitar re-renders.

```typescript
const areMessagesEqual = (
  prevProps: MessageItemProps,
  nextProps: MessageItemProps,
): boolean => {
  return prevProps.message.id === nextProps.message.id &&
         prevProps.message.status === nextProps.message.status;
};

export const MessageItem = React.memo(MessageItemComponent, areMessagesEqual);
```

**Benefício**: Re-renderiza apenas quando ID ou status mudam, ignorando outras mudanças no objeto.

---

### 9. **RecyclerListView Optimizations**

```typescript
// Função para estimar altura baseada no comprimento do texto
const estimateTextHeight = (text: string): number => {
  const baseHeight = 60;
  const charsPerLine = 35;
  const lineHeight = 20;
  const lines = Math.ceil(text.length / charsPerLine);
  return baseHeight + (lines * lineHeight);
};

const getEstimatedHeight = (message: Message): number => {
  if (message.type === 'image') {
    return 220;
  }
  return Math.max(70, Math.min(estimateTextHeight(message.text), 250));
};

<RecyclerListView
  canChangeSize={true}
  renderAheadOffset={500}
  initialRenderIndex={messages.length - 1}
  layoutProvider={new LayoutProvider(
    // ... type extractor
    (type, dim, index) => {
      const message = messages[index];
      dim.width = width;
      if (type === IMAGE_TYPE) {
        dim.height = 220;
      } else {
        dim.height = getEstimatedHeight(message); // Altura dinâmica!
      }
    }
  )}
/>
```

**Parâmetros**:
- `canChangeSize`: Permite items com altura dinâmica
- `renderAheadOffset`: 500px ahead rendering
- `initialRenderIndex`: Começa do último item (chat pattern)
- **Dynamic Height Calculation**: LayoutProvider agora calcula altura baseada no comprimento do texto (70px-250px)
- **Image Height**: Altura fixa de 220px para mensagens com imagens

---

### 10. **Legend List Optimizations**

```typescript
<LegendList
  recycleItems={true}
  maintainScrollAtEnd={true}
  alignItemsAtEnd={true}
  maintainVisibleContentPosition
  drawDistance={500}
/>
```

**Parâmetros**:
- `recycleItems`: Reutiliza componentes (como RecyclerView do Android)
- `maintainScrollAtEnd`: Mantém scroll no final quando novos items chegam
- `alignItemsAtEnd`: Alinha conteúdo ao final (estilo chat)
- `maintainVisibleContentPosition`: Previne scroll jumping
- `drawDistance`: Distância de pré-renderização (500px)

---

## 📊 Comparação de Otimizações por Lista

| Otimização | FlashList | RecyclerListView | FlatList | Legend List |
|------------|-----------|------------------|----------|-------------|
| Memoização de callbacks | ✅ | ✅ | ✅ | ✅ |
| Memoização de dados | ✅ | ✅ | ✅ | ✅ |
| Padrão invertido | ✅ | ✅ | ✅ | ✅ |
| removeClippedSubviews | N/A | N/A | ✅ | N/A |
| getItemLayout | N/A | ✅ (LayoutProvider) | ✅ | N/A |
| Reciclagem de componentes | Built-in | ✅ | ❌ | ✅ |
| ViewType optimization | ✅ | ✅ | ❌ | ❌ |
| Custom equality check | ✅ | ✅ | ✅ | ✅ |

---

## 🎯 Performance Esperada

Com todas as otimizações implementadas:

| Lista | FPS Esperado | Scroll Smoothness | Memory Usage |
|-------|--------------|-------------------|--------------|
| FlashList | 55-60 | Excelente | Médio |
| RecyclerListView | 55-60 | Excelente | Baixo |
| FlatList | 45-55 | Bom | Alto |
| Legend List | 55-60 | Excelente | Médio |

---

## 💡 Melhores Práticas Aplicadas

### ✅ DO (Implementado)

1. ✅ Use `useCallback` para todas as funções passadas como props
2. ✅ Use `useMemo` para computações caras
3. ✅ Implemente `keyExtractor` com valores estáveis
4. ✅ Use `React.memo` com comparação customizada
5. ✅ Configure `initialNumToRender` baseado no viewport
6. ✅ Use `getItemLayout` quando items têm altura fixa
7. ✅ Ative `removeClippedSubviews` no FlatList
8. ✅ Use padrão invertido para chat UIs
9. ✅ Memoize componentes de lista

### ❌ DON'T (Evitado)

1. ❌ Criar funções inline no renderItem
2. ❌ Usar index como key
3. ❌ Atualizar estado durante renderização
4. ❌ Renderizar todos os items de uma vez
5. ❌ Ignorar warnings de performance
6. ❌ Usar objetos inline como props

---

## 🔧 Como Testar as Otimizações

1. **Modo Release**: Sempre teste em Release mode
   ```bash
   npm run ios -- --configuration Release
   npm run android -- --variant=release
   ```

2. **Observe o FPS Counter**: Deve estar verde (55+ FPS)

3. **Scroll Rápido**: Faça scroll rápido e observe:
   - Não deve haver blank spaces
   - FPS deve permanecer alto
   - Sem lag ou stuttering

4. **Memory Profiler**: Use React Native Debugger para verificar:
   - Número de re-renders
   - Memory leaks
   - Component mount/unmount cycles

---

## 📈 Próximas Otimizações Possíveis

1. **Virtualização de Imagens**: Lazy load com placeholders
2. **Web Workers**: Processamento em background
3. **Compression**: Otimizar tamanho dos dados
4. **Infinite Scroll**: Pagination para datasets maiores
5. **Image Caching**: Cache de imagens para evitar re-downloads
6. **Skeleton Screens**: Loading states mais elegantes

---

## 🔧 RecyclerListView: Cálculo Dinâmico de Altura

### Problema Identificado
RecyclerListView estava usando altura fixa de **80px** para todas as mensagens de texto, causando:
- Mensagens longas sendo cortadas
- Espaçamento inconsistente
- Layout visualmente quebrado
- Scroll impreciso

### Solução Implementada

**1. Função de Estimativa de Altura**
```typescript
const estimateTextHeight = (text: string): number => {
  const baseHeight = 60; // padding + timestamp + metadata
  const charsPerLine = 35; // caracteres por linha
  const lineHeight = 20; // altura de cada linha
  const lines = Math.ceil(text.length / charsPerLine);
  return baseHeight + (lines * lineHeight);
};
```

**2. Altura Estimada por Tipo**
```typescript
const getEstimatedHeight = (message: Message): number => {
  if (message.type === 'image') {
    return 220; // Altura fixa para imagens
  }
  return Math.max(70, Math.min(estimateTextHeight(message.text), 250));
};
```
- **Mínimo**: 70px (mensagens muito curtas)
- **Máximo**: 250px (mensagens muito longas)
- **Dinâmico**: Calculado com base no comprimento do texto

**3. LayoutProvider Atualizado**
```typescript
(type, dim, index) => {
  const message = messages[index];
  dim.width = width;

  if (type === ViewTypes.USER_IMAGE || type === ViewTypes.CONTACT_IMAGE) {
    dim.height = 220; // Fixa para imagens
  } else {
    dim.height = getEstimatedHeight(message); // Dinâmica para texto
  }
}
```

### Benefícios
✅ Mensagens de texto variam entre 70px e 250px baseado no conteúdo
✅ Layout visualmente correto para mensagens longas e curtas
✅ Scroll preciso com `canChangeSize={true}`
✅ Performance mantida com estimativas inteligentes

### Localização
- **Arquivo**: `src/screens/RecyclerListViewScreen.tsx`
- **Linhas**: 18-33 (funções de estimativa), 64-75 (LayoutProvider)

---

## 🎓 Referências

- [React Native Performance](https://reactnative.dev/docs/performance)
- [FlatList Optimization](https://reactnative.dev/docs/optimizing-flatlist-configuration)
- [FlashList Documentation](https://shopify.github.io/flash-list/)
- [RecyclerListView GitHub](https://github.com/Flipkart/recyclerlistview)
- [RecyclerListView Dynamic Heights](https://github.com/Flipkart/recyclerlistview/wiki/Dynamic-Heights)
- [Legend List Docs](https://legendapp.com/open-source/list/)
- [React Memo Deep Dive](https://react.dev/reference/react/memo)
- [useCallback Best Practices](https://react.dev/reference/react/useCallback)

---

## 🏆 Resultado Final

Todas as 4 listas agora implementam:
- ✅ Memoização completa (callbacks e dados)
- ✅ Padrão invertido para chat UIs
- ✅ Otimizações específicas de cada biblioteca
- ✅ Comparação customizada no MessageItem
- ✅ Performance monitoring em tempo real
- ✅ TypeScript sem erros
- ✅ Pronto para produção

**Performance Target**: 55-60 FPS constante durante scroll em dispositivos mid-range.
