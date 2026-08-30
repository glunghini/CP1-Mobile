import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

type LoadingProps = {
  label?: string;
};

export default function Loading({ label }: LoadingProps) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="small" color={colors.primary} />
      {label ? <Text style={styles.label}>{label}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  label: {
    color: colors.muted,
    fontSize: 14,
  },
});
