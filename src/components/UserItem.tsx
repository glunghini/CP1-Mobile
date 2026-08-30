import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { providerLabel } from '../utils/chatRules';
import { colors } from '../theme';
import type { ChatUser } from '../types/user';

type UserItemProps = {
  user: ChatUser;
  onPress: (user: ChatUser) => void;
};

export default function UserItem({ user, onPress }: UserItemProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
      onPress={() => onPress(user)}
    >
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{user.name.charAt(0).toUpperCase()}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.provider}>{providerLabel[user.provider]}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  pressed: {
    backgroundColor: colors.surface,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 16,
    color: colors.text,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    color: colors.text,
  },
  provider: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 2,
  },
});
