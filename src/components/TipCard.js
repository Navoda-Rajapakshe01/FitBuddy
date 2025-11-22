// src/components/TipCard.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useAppTheme } from '../theme';

const TipCard = ({ tip, onPress, isFavorite }) => {
  const theme = useAppTheme();
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
      style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
    >
      <View style={styles.rowBetween}>
        <View style={styles.row}>
          <View style={[styles.iconWrap, { backgroundColor: theme.colors.primary + '10' }]}>
            <Feather name="heart" size={18} color={theme.colors.primary} />
          </View>
          <View>
            <Text style={[styles.title, { color: theme.colors.textPrimary }]}>{tip.title}</Text>
            <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>by {tip.author || 'Community'}</Text>
          </View>
        </View>
        {isFavorite ? <Feather name="heart" size={20} color={theme.colors.primary} /> : null}
      </View>
      <Text style={[styles.description, { color: theme.colors.textSecondary }]} numberOfLines={2}>
        {tip.description}
      </Text>
      <View style={[styles.tag, { backgroundColor: theme.colors.accent + '15' }]}>
        <Text style={{ color: theme.colors.accent, fontWeight: '600' }}>{tip.status}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontWeight: '700',
    fontSize: 16,
  },
  subtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  description: {
    marginTop: 8,
    lineHeight: 20,
  },
  tag: {
    alignSelf: 'flex-start',
    marginTop: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
});

export default TipCard;
