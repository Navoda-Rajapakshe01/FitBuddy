// src/components/WaterProgressCard.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useAppTheme } from '../theme';

const WaterProgressCard = ({ total, goal }) => {
  const theme = useAppTheme();
  const progress = Math.min(1, total / goal || 0);
  const percent = Math.round(progress * 100);

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
      <View style={styles.header}>
        <View style={[styles.iconWrap, { backgroundColor: theme.colors.primary + '12' }]}>
          <Feather name="droplet" size={18} color={theme.colors.primary} />
        </View>
        <Text style={{ color: theme.colors.textPrimary, fontWeight: '700' }}>Water intake</Text>
        <Text style={{ color: theme.colors.textSecondary }}>{percent}% of goal</Text>
      </View>
      <View style={[styles.progress, { backgroundColor: theme.colors.border }]}>
        <View style={[styles.fill, { width: `${percent}%`, backgroundColor: theme.colors.primary }]} />
      </View>
      <Text style={{ marginTop: 8, color: theme.colors.textSecondary }}>
        {total} ml / {goal} ml
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progress: {
    height: 10,
    borderRadius: 10,
    overflow: 'hidden',
    marginTop: 12,
  },
  fill: {
    height: '100%',
    borderRadius: 10,
  },
});

export default WaterProgressCard;
