import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  buildConversationId,
  ensureConversation,
  listenMessages,
  sendMessage,
} from '../services/chatService';
import type { ChatMessage } from '../types/chat';
import type { ChatUser } from '../types/user';

type UseChatResult = {
  messages: ChatMessage[];
  loading: boolean;
  error: string | null;
  send: (text: string) => Promise<void>;
};

export function useChat(currentUser: ChatUser, contact: ChatUser): UseChatResult {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const conversationId = useMemo(
    () => buildConversationId(currentUser.uid, contact.uid),
    [currentUser.uid, contact.uid]
  );

  useEffect(() => {
    let active = true;
    setLoading(true);

    ensureConversation(currentUser.uid, contact.uid).catch(() => {
      if (active) setError('Nao foi possivel abrir a conversa.');
    });

    const unsubscribe = listenMessages(
      conversationId,
      (list) => {
        if (!active) return;
        setMessages(list);
        setError(null);
        setLoading(false);
      },
      () => {
        if (!active) return;
        setError('Nao foi possivel carregar as mensagens.');
        setLoading(false);
      }
    );

    return () => {
      active = false;
      unsubscribe();
    };
  }, [conversationId, currentUser.uid, contact.uid]);

  const send = useCallback(
    async (text: string) => {
      const content = text.trim();
      if (content.length === 0) return;
      try {
        setError(null);
        await sendMessage({
          conversationId,
          senderId: currentUser.uid,
          receiverId: contact.uid,
          text: content,
        });
      } catch {
        setError('A mensagem nao foi enviada. Tente novamente.');
      }
    },
    [conversationId, currentUser.uid, contact.uid]
  );

  return { messages, loading, error, send };
}
