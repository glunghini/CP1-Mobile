import React, {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { Platform } from 'react-native';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from '../services/firebase';
import {
  loginWithApple,
  loginWithEmail,
  loginWithGooglePopup,
  logout,
  mapAuthError,
  registerWithEmail,
  resolveProvider,
} from '../services/authService';
import { getUser, saveUser } from '../services/userService';
import type { ChatUser } from '../types/user';

type AuthContextValue = {
  user: ChatUser | null;
  initializing: boolean;
  loading: boolean;
  error: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signInWithApple: () => Promise<void>;
  signOutUser: () => Promise<void>;
  clearError: () => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<ChatUser | null>(null);
  const [initializing, setInitializing] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Monta o ChatUser a partir do usuario do Authentication e grava no Realtime Database.
  const syncUser = useCallback(async (firebaseUser: User): Promise<void> => {
    const provider = resolveProvider(firebaseUser);
    const stored = await getUser(firebaseUser.uid);
    const fallback = firebaseUser.email?.split('@')[0] ?? 'Usuario';
    const name = firebaseUser.displayName ?? stored?.name ?? fallback;

    const chatUser: ChatUser = {
      uid: firebaseUser.uid,
      name,
      email: firebaseUser.email,
      provider,
    };

    await saveUser(chatUser);
    setUser(chatUser);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null);
        setInitializing(false);
        return;
      }
      syncUser(firebaseUser)
        .catch(() => setError('Nao foi possivel carregar seu perfil.'))
        .finally(() => setInitializing(false));
    });
    return unsubscribe;
  }, [syncUser]);

  const run = useCallback(async (action: () => Promise<void>): Promise<void> => {
    setLoading(true);
    setError(null);
    try {
      await action();
    } catch (unknownError) {
      setError(mapAuthError(unknownError));
    } finally {
      setLoading(false);
    }
  }, []);

  const signIn = useCallback(
    (email: string, password: string) =>
      run(async () => {
        const credential = await loginWithEmail(email.trim(), password);
        await syncUser(credential.user);
      }),
    [run, syncUser]
  );

  const signUp = useCallback(
    (name: string, email: string, password: string) =>
      run(async () => {
        const credential = await registerWithEmail(name.trim(), email.trim(), password);
        await syncUser(credential.user);
      }),
    [run, syncUser]
  );

  const signInWithGoogle = useCallback(
    () =>
      run(async () => {
        if (Platform.OS !== 'web') {
          throw new Error(
            'O login com Google roda no navegador. No celular ele exige um development build.'
          );
        }
        const credential = await loginWithGooglePopup();
        await syncUser(credential.user);
      }),
    [run, syncUser]
  );

  const signInWithApple = useCallback(
    () =>
      run(async () => {
        const credential = await loginWithApple();
        await syncUser(credential.user);
      }),
    [run, syncUser]
  );

  const signOutUser = useCallback(
    () =>
      run(async () => {
        await logout();
        setUser(null);
      }),
    [run]
  );

  const clearError = useCallback(() => setError(null), []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      initializing,
      loading,
      error,
      signIn,
      signUp,
      signInWithGoogle,
      signInWithApple,
      signOutUser,
      clearError,
    }),
    [
      user,
      initializing,
      loading,
      error,
      signIn,
      signUp,
      signInWithGoogle,
      signInWithApple,
      signOutUser,
      clearError,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
