import type { AuthProvider, ChatUser } from '../types/user';

export const providerLabel: Record<AuthProvider, string> = {
  password: 'E-mail e senha',
  google: 'Google',
  apple: 'Apple',
};

// Regra do trabalho: e-mail/senha so conversa com Google ou Apple.
// Exatamente um dos dois lados precisa ser 'password'.
export function canChat(a: AuthProvider, b: AuthProvider): boolean {
  return (a === 'password') !== (b === 'password');
}

export function filterContacts(current: ChatUser, users: ChatUser[]): ChatUser[] {
  return users.filter(
    (user) => user.uid !== current.uid && canChat(current.provider, user.provider)
  );
}
