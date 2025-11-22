// src/screens/favorites/FavoritesScreen.js
// Displays favourited tips with navigation back to discovery.
import React, { useMemo } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import TipCard from '../../components/TipCard';
import PrimaryButton from '../../components/PrimaryButton';
import { useAppTheme } from '../../theme';

const FavoritesScreen = ({ navigation }) => {
  const theme = useAppTheme();
  const tips = useSelector((state) => state.tips.items);
  const favoriteTipIds = useSelector((state) => state.favorites.favoriteTipIds || []);
  const savedTipIds = useSelector((state) => state.favorites.savedTipIds || []);

  const favoriteTips = useMemo(
    () => tips.filter((tip) => favoriteTipIds.includes(tip.id)),
    [tips, favoriteTipIds]
  );
  const savedTips = useMemo(
    () => tips.filter((tip) => savedTipIds.includes(tip.id)),
    [tips, savedTipIds]
  );

  if (!favoriteTips.length && !savedTips.length) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
        <View style={[styles.emptyContainer, { backgroundColor: theme.colors.background }]}>
          <Text style={{ color: theme.colors.textSecondary, marginBottom: 12 }}>No favourites yet.</Text>
          <PrimaryButton title="Explore tips" icon="compass" onPress={() => navigation.navigate('Home')} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <FlatList
          data={favoriteTips}
          keyExtractor={(item) => `fav-${item.id}`}
          renderItem={({ item }) => (
            <TipCard
              tip={item}
              isFavorite
              onPress={() => navigation.navigate('Home', { screen: 'TipDetails', params: { tip: item } })}
            />
          )}
          ListHeaderComponent={
            favoriteTips.length ? (
              <Text style={[styles.sectionTitle, { color: theme.colors.textPrimary }]}>Favourites</Text>
            ) : null
          }
          ListFooterComponent={
            savedTips.length ? (
              <View>
                <Text style={[styles.sectionTitle, { color: theme.colors.textPrimary, marginTop: 16 }]}>
                  Saved for later
                </Text>
                {savedTips.map((item) => (
                  <TipCard
                    key={`saved-${item.id}`}
                    tip={item}
                    isFavorite={favoriteTipIds.includes(item.id)}
                    onPress={() => navigation.navigate('Home', { screen: 'TipDetails', params: { tip: item } })}
                  />
                ))}
              </View>
            ) : null
          }
          contentContainerStyle={{ padding: 16, paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 8,
  },
});

export default FavoritesScreen;
