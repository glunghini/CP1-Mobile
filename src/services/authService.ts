import {
  createUserWithEmailAndPassword,
  signInWithCredential,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  GoogleAuthProvider,
  OAuthProvider,
  type User,
  type UserCredential,
} from 'firebase/auth';
import * as AppleAuthentication from 'expo-apple-authentication';
import * as Crypto from 'expo-crypto';
import { Platform } from 'react-native';
import { auth } from './firebase';
import type { AuthProvider } from '../types/user';

export function resolveProvider(user: User): AuthProvider {
  const providerId = user.providerData[0]?.providerId ?? 'password';
  if (providerId === 'google.com') return 'google';
  if (providerId === 'apple.com') return 'apple';
  return 'password';
}

export async function registerWithEmail(
  name: string,
  email: string,
  password: string
): Promise<UserCredential> {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(credential.user, { displayName: name });
  return credential;
}

export function loginWithEmail(email: string, password: string): Promise<UserCredential> {
  return signInWithEmailAndPassword(auth, email, password);
}

export function loginWithGooglePopup(): Promise<UserCredential> {
  const provider = new GoogleAuthProvider();
  return signInWithPopup(auth, provider);
}

export function loginWithGoogleIdToken(idToken: string): Promise<UserCredential> {
  const credential = GoogleAuthProvider.credential(idToken);
  return signInWithCredential(auth, credential);
}

export async function loginWithApple(): Promise<UserCredential> {
  if (Platform.OS !== 'ios') {
    throw new Error('O login com Apple funciona apenas em dispositivos iOS.');
  }

  const available = await AppleAuthentication.isAvailableAsync();
  if (!available) {
    throw new Error('Este dispositivo nao oferece suporte ao login com Apple.');
  }

  const rawNonce = Crypto.randomUUID();
  const hashedNonce = await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    rawNonce
  );

  const appleCredential = await AppleAuthentication.signInAsync({
    requestedScopes: [
      AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
      AppleAuthentication.AppleAuthenticationScope.EMAIL,
    ],
    nonce: hashedNonce,
  });

  if (!appleCredential.identityToken) {
    throw new Error('Nao foi possivel obter o token de identidade da Apple.');
  }

  const provider = new OAuthProvider('apple.com');
  const credential = provider.credential({
    idToken: appleCredential.identityToken,
    rawNonce,
  });

  const result = await signInWithCredential(auth, credential);

  // A Apple envia o nome apenas no primeiro login.
  const fullName = appleCredential.fullName;
  if (!result.user.displayName && fullName?.givenName) {
    const name = `${fullName.givenName} ${fullName.familyName ?? ''}`.trim();
    await updateProfile(result.user, { displayName: name });
  }

  return result;
}

export function logout(): Promise<void> {
  return signOut(auth);
}

export function mapAuthError(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code: unknown }).code)
      : '';

  switch (code) {
    case 'auth/invalid-email':
      return 'E-mail invalido.';
    case 'auth/missing-password':
      return 'Informe a senha.';
    case 'auth/weak-password':
      return 'A senha precisa ter no minimo 6 caracteres.';
    case 'auth/email-already-in-use':
      return 'Este e-mail ja esta cadastrado.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'E-mail ou senha incorretos.';
    case 'auth/network-request-failed':
      return 'Falha de conexao. Verifique sua internet.';
    case 'auth/too-many-requests':
      return 'Muitas tentativas seguidas. Tente novamente em alguns minutos.';
    case 'auth/popup-closed-by-user':
    case 'ERR_REQUEST_CANCELED':
      return 'Login cancelado.';
    case 'auth/operation-not-allowed':
      return 'Provedor nao habilitado no Firebase Authentication.';
    default:
      if (error instanceof Error && error.message.length > 0) return error.message;
      return 'Nao foi possivel concluir a operacao.';
  }
}
