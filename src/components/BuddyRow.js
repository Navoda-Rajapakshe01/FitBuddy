// src/components/BuddyRow.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useAppTheme } from '../theme';

const BuddyRow = ({ buddy }) => {
  const theme = useAppTheme();
  return (
    <View style={[styles.row, { borderColor: theme.colors.border }]}> 
      <View style={[styles.avatar, { backgroundColor: theme.colors.primary + '18' }]}>
        <Feather name="user" size={16} color={theme.colors.primary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ color: theme.colors.textPrimary, fontWeight: '700' }}>{buddy.name}</Text>
        <Text style={{ color: theme.colors.textSecondary, fontSize: 12 }}>{buddy.status}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    gap: 10,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default BuddyRow;
