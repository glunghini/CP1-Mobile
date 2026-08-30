import { useEffect, useMemo, useState } from 'react';
import { listenUsers } from '../services/userService';
import { filterContacts } from '../utils/chatRules';
import type { ChatUser } from '../types/user';

type UseContactsResult = {
  contacts: ChatUser[];
  loading: boolean;
  error: string | null;
};

export function useContacts(currentUser: ChatUser): UseContactsResult {
  const [users, setUsers] = useState<ChatUser[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = listenUsers(
      (list) => {
        setUsers(list);
        setError(null);
        setLoading(false);
      },
      () => {
        setError('Nao foi possivel carregar os contatos.');
        setLoading(false);
      }
    );
    return unsubscribe;
  }, []);

  const contacts = useMemo(() => filterContacts(currentUser, users), [currentUser, users]);

  return { contacts, loading, error };
}
