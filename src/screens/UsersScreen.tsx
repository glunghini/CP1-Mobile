import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import ErrorMessage from '../components/ErrorMessage';
import Loading from '../components/Loading';
import UserItem from '../components/UserItem';
import { useAuth } from '../hooks/useAuth';
import { useContacts } from '../hooks/useContacts';
import { providerLabel } from '../utils/chatRules';
import { colors } from '../theme';
import type { ChatUser } from '../types/user';

type UsersScreenProps = {
  currentUser: ChatUser;
  onSelectContact: (contact: ChatUser) => void;
};

export default function UsersScreen({ currentUser, onSelectContact }: UsersScreenProps) {
  const { signOutUser } = useAuth();
  const { contacts, loading, error } = useContacts(currentUser);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>{currentUser.name}</Text>
          <Text style={styles.headerProvider}>{providerLabel[currentUser.provider]}</Text>
        </View>
        <Pressable onPress={signOutUser}>
          <Text style={styles.logout}>Sair</Text>
        </Pressable>
      </View>

      {error ? (
        <View style={styles.messageArea}>
          <ErrorMessage message={error} />
        </View>
      ) : null}

      {loading ? (
        <Loading label="Carregando contatos" />
      ) : (
        <FlatList
          data={contacts}
          keyExtractor={(item) => item.uid}
          renderItem={({ item }) => <UserItem user={item} onPress={onSelectContact} />}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>Nenhum contato disponivel</Text>
              <Text style={styles.emptyText}>
                {currentUser.provider === 'password'
                  ? 'Cadastre um usuario com Google ou Apple para conversar.'
                  : 'Cadastre um usuario com e-mail e senha para conversar.'}
              </Text>
            </View>
          }
        />
      )}
    </View>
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
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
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
  logout: {
    fontSize: 15,
    color: colors.danger,
  },
  messageArea: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  empty: {
    padding: 24,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 16,
    color: colors.text,
    marginBottom: 6,
  },
  emptyText: {
    fontSize: 14,
    color: colors.muted,
    textAlign: 'center',
  },
});
