// src/components/ExerciseCard.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useAppTheme } from '../theme';

const ExerciseCard = ({ exercise, isCompleted, onToggle }) => {
  const theme = useAppTheme();
  return (
    <TouchableOpacity
      onPress={onToggle}
      activeOpacity={0.9}
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.card,
          borderColor: isCompleted ? theme.colors.primary : theme.colors.border,
        },
      ]}
    >
      <View style={styles.row}>
        <View style={[styles.iconWrap, { backgroundColor: theme.colors.primary + '12' }]}>
          <Feather name="activity" size={20} color={theme.colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.title, { color: theme.colors.textPrimary }]}>{exercise.name}</Text>
          <Text style={[styles.meta, { color: theme.colors.textSecondary }]}>
            {exercise.category} • Target: {exercise.target}
          </Text>
        </View>
        <Feather
          name={isCompleted ? 'check-circle' : 'circle'}
          size={22}
          color={isCompleted ? theme.colors.success : theme.colors.textSecondary}
        />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontWeight: '700',
    fontSize: 16,
  },
  meta: {
    marginTop: 4,
    fontSize: 12,
  },
});

export default ExerciseCard;
