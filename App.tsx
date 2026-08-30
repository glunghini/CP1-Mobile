import React, { useEffect, useState } from 'react';
import { Platform, SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import Loading from './src/components/Loading';
import { AuthProvider } from './src/contexts/AuthContext';
import { useAuth } from './src/hooks/useAuth';
import ChatScreen from './src/screens/ChatScreen';
import LoginScreen from './src/screens/LoginScreen';
import UsersScreen from './src/screens/UsersScreen';
import { colors } from './src/theme';
import type { ChatUser } from './src/types/user';

function Routes() {
  const { user, initializing } = useAuth();
  const [contact, setContact] = useState<ChatUser | null>(null);

  useEffect(() => {
    if (!user) setContact(null);
  }, [user]);

  if (initializing) return <Loading label="Carregando" />;
  if (!user) return <LoginScreen />;
  if (!contact) return <UsersScreen currentUser={user} onSelectContact={setContact} />;

  return <ChatScreen currentUser={user} contact={contact} onBack={() => setContact(null)} />;
}

export default function App() {
  return (
    <AuthProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
        <Routes />
      </SafeAreaView>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
});
