// src/components/HeaderGreeting.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useAppTheme } from '../theme';

const HeaderGreeting = ({ name = 'Friend' }) => {
  const theme = useAppTheme();
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={[styles.avatar, { backgroundColor: theme.colors.primary + '12' }]}>
          <Feather name="user" size={18} color={theme.colors.primary} />
        </View>
        <View>
          <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>Hi, {name} 👋</Text>
          <Text style={[styles.title, { color: theme.colors.textPrimary }]}>Ready to move today?</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subtitle: {
    fontSize: 14,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
});

export default HeaderGreeting;
