// src/screens/home/TipDetailsScreen.js
// Shows the full content of a wellness tip and lets users favourite it.
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import PrimaryButton from '../../components/PrimaryButton';
import { toggleFavoriteTip, toggleSavedTip } from '../../store/slices/favoritesSlice';
import { useAppTheme } from '../../theme';

const TipDetailsScreen = ({ route }) => {
  const theme = useAppTheme();
  const dispatch = useDispatch();
  const favoriteTipIds = useSelector((state) => state.favorites.favoriteTipIds || []);
  const savedTipIds = useSelector((state) => state.favorites.savedTipIds || []);
  const { tip } = route.params || {};

  if (!tip) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Text style={{ color: theme.colors.textSecondary }}>No tip data available.</Text>
      </View>
    );
  }

  const isFavorite = favoriteTipIds.includes(tip.id);
  const isSaved = savedTipIds.includes(tip.id);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <View style={[styles.badge, { backgroundColor: theme.colors.primary + '12' }]}>
        <Feather name="heart" size={18} color={theme.colors.primary} />
        <Text style={{ marginLeft: 8, color: theme.colors.primary, fontWeight: '700' }}>{tip.status}</Text>
      </View>

      <Text style={[styles.title, { color: theme.colors.textPrimary }]}>{tip.title}</Text>
      <Text style={[styles.author, { color: theme.colors.textSecondary }]}>Author: {tip.author}</Text>
      <Text style={[styles.body, { color: theme.colors.textSecondary }]}>{tip.description}</Text>

      <PrimaryButton
        title={isFavorite ? 'Remove from favourites' : 'Add to favourites'}
        icon="heart"
        onPress={() => dispatch(toggleFavoriteTip(tip.id))}
        variant={isFavorite ? 'secondary' : 'primary'}
        style={{ marginTop: 20 }}
      />
      <PrimaryButton
        title={isSaved ? 'Remove from saved' : 'Save for later'}
        icon="bookmark"
        onPress={() => dispatch(toggleSavedTip(tip.id))}
        variant="secondary"
        style={{ marginTop: 10 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  title: {
    marginTop: 14,
    fontSize: 24,
    fontWeight: '800',
  },
  author: {
    marginTop: 6,
    fontSize: 14,
  },
  body: {
    marginTop: 14,
    fontSize: 16,
    lineHeight: 22,
  },
});

export default TipDetailsScreen;
