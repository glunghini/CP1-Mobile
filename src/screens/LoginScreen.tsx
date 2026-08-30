import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import ErrorMessage from '../components/ErrorMessage';
import { useAuth } from '../hooks/useAuth';
import { colors } from '../theme';

type Mode = 'login' | 'register';

export default function LoginScreen() {
  const { signIn, signUp, signInWithGoogle, signInWithApple, loading, error, clearError } =
    useAuth();

  const [mode, setMode] = useState<Mode>('login');
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const toggleMode = useCallback(() => {
    clearError();
    setMode((previous) => (previous === 'login' ? 'register' : 'login'));
  }, [clearError]);

  const handleSubmit = useCallback(async () => {
    if (mode === 'login') {
      await signIn(email, password);
      return;
    }
    await signUp(name, email, password);
  }, [mode, name, email, password, signIn, signUp]);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Chat</Text>
        <Text style={styles.subtitle}>
          {mode === 'login' ? 'Entre para conversar' : 'Crie sua conta para comecar'}
        </Text>

        {error ? <ErrorMessage message={error} /> : null}

        {mode === 'register' ? (
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Nome"
            placeholderTextColor={colors.muted}
            autoCapitalize="words"
          />
        ) : null}

        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="E-mail"
          placeholderTextColor={colors.muted}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          placeholder="Senha"
          placeholderTextColor={colors.muted}
          secureTextEntry
        />

        <Pressable style={styles.primaryButton} onPress={handleSubmit} disabled={loading}>
          {loading ? (
            <ActivityIndicator size="small" color="#ffffff" />
          ) : (
            <Text style={styles.primaryButtonText}>
              {mode === 'login' ? 'Entrar' : 'Criar conta'}
            </Text>
          )}
        </Pressable>

        <Pressable onPress={toggleMode} disabled={loading}>
          <Text style={styles.link}>
            {mode === 'login' ? 'Nao tem conta? Cadastre-se' : 'Ja tenho conta'}
          </Text>
        </Pressable>

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>ou</Text>
          <View style={styles.dividerLine} />
        </View>

        <Pressable style={styles.secondaryButton} onPress={signInWithGoogle} disabled={loading}>
          <Text style={styles.secondaryButtonText}>Entrar com Google</Text>
        </Pressable>

        <Pressable style={styles.secondaryButton} onPress={signInWithApple} disabled={loading}>
          <Text style={styles.secondaryButtonText}>Entrar com Apple</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 26,
    color: colors.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    color: colors.muted,
    marginBottom: 24,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 12,
    fontSize: 15,
    color: colors.text,
  },
  primaryButton: {
    height: 48,
    borderRadius: 8,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
  },
  link: {
    marginTop: 16,
    textAlign: 'center',
    color: colors.muted,
    fontSize: 14,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
    gap: 12,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    color: colors.muted,
    fontSize: 13,
  },
  secondaryButton: {
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  secondaryButtonText: {
    color: colors.text,
    fontSize: 15,
  },
});
