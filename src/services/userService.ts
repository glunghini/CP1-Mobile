import { get, onValue, ref, set } from 'firebase/database';
import { database } from './firebase';
import type { ChatUser, UserRecord } from '../types/user';

export async function saveUser(user: ChatUser): Promise<void> {
  const record: UserRecord = {
    name: user.name,
    email: user.email,
    provider: user.provider,
  };
  await set(ref(database, `users/${user.uid}`), record);
}

export async function getUser(uid: string): Promise<ChatUser | null> {
  const snapshot = await get(ref(database, `users/${uid}`));
  if (!snapshot.exists()) return null;
  const record = snapshot.val() as UserRecord;
  return { uid, ...record };
}

export function listenUsers(
  onUsers: (users: ChatUser[]) => void,
  onFailure: (error: Error) => void
): () => void {
  return onValue(
    ref(database, 'users'),
    (snapshot) => {
      const users: ChatUser[] = [];
      snapshot.forEach((child) => {
        const record = child.val() as UserRecord;
        users.push({ uid: String(child.key), ...record });
      });
      onUsers(users);
    },
    onFailure
  );
}
