// src/components/ChallengeCard.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useAppTheme } from '../theme';

const ChallengeCard = ({ challenge, onToggleJoin, onComplete }) => {
  const theme = useAppTheme();
  return (
    <View
      style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border, opacity: challenge.completed ? 0.9 : 1 }]}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.textPrimary }]}>{challenge.title}</Text>
        {challenge.completed ? <Feather name="award" size={18} color={theme.colors.success} /> : null}
      </View>
      <Text style={{ color: theme.colors.textSecondary, marginBottom: 8 }}>{challenge.description}</Text>
      <View style={styles.row}>
        <TouchableOpacity onPress={onToggleJoin} style={styles.action}>
          <Feather name={challenge.joined ? 'x-circle' : 'plus-circle'} size={16} color={theme.colors.primary} />
          <Text style={[styles.actionText, { color: theme.colors.primary }]}> {challenge.joined ? 'Leave' : 'Join'}</Text>
        </TouchableOpacity>
        {challenge.joined && !challenge.completed ? (
          <TouchableOpacity onPress={onComplete} style={styles.action}>
            <Feather name="check-circle" size={16} color={theme.colors.success} />
            <Text style={[styles.actionText, { color: theme.colors.success }]}> Mark done</Text>
          </TouchableOpacity>
        ) : null}
        {challenge.completed ? <Text style={{ color: theme.colors.success, fontWeight: '700' }}>Completed!</Text> : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 15,
    fontWeight: '800',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionText: {
    fontWeight: '700',
  },
});

export default ChallengeCard;
