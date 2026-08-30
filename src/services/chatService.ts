import { get, onValue, orderByChild, push, query, ref, set } from 'firebase/database';
import { database } from './firebase';
import type { ChatMessage, Conversation, MessageRecord, SendMessageInput } from '../types/chat';

// O id da conversa e sempre os dois uid em ordem alfabetica.
// Assim os dois participantes chegam no mesmo caminho do banco.
export function buildConversationId(uidA: string, uidB: string): string {
  return [uidA, uidB].sort().join('_');
}

export async function ensureConversation(uidA: string, uidB: string): Promise<Conversation> {
  const id = buildConversationId(uidA, uidB);
  const conversationRef = ref(database, `conversations/${id}`);
  const snapshot = await get(conversationRef);

  if (snapshot.exists()) {
    const data = snapshot.val() as Omit<Conversation, 'id'>;
    return { id, ...data };
  }

  const participants = [uidA, uidB].sort() as [string, string];
  const data: Omit<Conversation, 'id'> = { participants, createdAt: Date.now() };
  await set(conversationRef, data);
  return { id, ...data };
}

export async function sendMessage(input: SendMessageInput): Promise<void> {
  const messageRef = push(ref(database, `messages/${input.conversationId}`));
  const record: MessageRecord = {
    senderId: input.senderId,
    receiverId: input.receiverId,
    text: input.text,
    createdAt: Date.now(),
  };
  await set(messageRef, record);
}

export function listenMessages(
  conversationId: string,
  onMessages: (messages: ChatMessage[]) => void,
  onFailure: (error: Error) => void
): () => void {
  const messagesQuery = query(
    ref(database, `messages/${conversationId}`),
    orderByChild('createdAt')
  );

  return onValue(
    messagesQuery,
    (snapshot) => {
      const messages: ChatMessage[] = [];
      snapshot.forEach((child) => {
        const record = child.val() as MessageRecord;
        messages.push({ id: String(child.key), conversationId, ...record });
      });
      onMessages(messages);
    },
    onFailure
  );
}
