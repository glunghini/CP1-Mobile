import React, { useCallback, useRef } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import ChatInput from '../components/ChatInput';
import ErrorMessage from '../components/ErrorMessage';
import Loading from '../components/Loading';
import MessageBubble from '../components/MessageBubble';
import { useChat } from '../hooks/useChat';
import { providerLabel } from '../utils/chatRules';
import { colors } from '../theme';
import type { ChatMessage } from '../types/chat';
import type { ChatUser } from '../types/user';

type ChatScreenProps = {
  currentUser: ChatUser;
  contact: ChatUser;
  onBack: () => void;
};

export default function ChatScreen({ currentUser, contact, onBack }: ChatScreenProps) {
  const { messages, loading, error, send } = useChat(currentUser, contact);
  const listRef = useRef<FlatList<ChatMessage>>(null);

  const scrollToEnd = useCallback(() => {
    listRef.current?.scrollToEnd({ animated: true });
  }, []);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 8 : 0}
    >
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.back}>
          <Text style={styles.backText}>Voltar</Text>
        </Pressable>
        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>{contact.name}</Text>
          <Text style={styles.headerProvider}>{providerLabel[contact.provider]}</Text>
        </View>
      </View>

      {error ? (
        <View style={styles.messageArea}>
          <ErrorMessage message={error} />
        </View>
      ) : null}

      {loading ? (
        <Loading label="Carregando mensagens" />
      ) : (
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <MessageBubble message={item} isOwn={item.senderId === currentUser.uid} />
          )}
          onContentSizeChange={scrollToEnd}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyText}>
                Nenhuma mensagem ainda. Envie a primeira.
              </Text>
            </View>
          }
        />
      )}

      <ChatInput onSend={send} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  back: {
    marginRight: 14,
  },
  backText: {
    fontSize: 15,
    color: colors.muted,
  },
  headerInfo: {
    flex: 1,
  },
  headerName: {
    fontSize: 17,
    color: colors.text,
  },
  headerProvider: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 2,
  },
  messageArea: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  list: {
    padding: 16,
    flexGrow: 1,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: colors.muted,
  },
});
