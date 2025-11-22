// src/screens/home/HomeScreen.js
// Landing area showing greeting, quick stats, and a list of wellness tips pulled from DummyJSON.
import React, { useEffect, useCallback, useState, useMemo } from 'react';
import { View, Text, FlatList, RefreshControl, ActivityIndicator, StyleSheet, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import TipCard from '../../components/TipCard';
import HeaderGreeting from '../../components/HeaderGreeting';
import WaterProgressCard from '../../components/WaterProgressCard';
import PrimaryButton from '../../components/PrimaryButton';
import { fetchTips } from '../../store/slices/tipsSlice';
import { useAppTheme } from '../../theme';

const HomeScreen = ({ navigation }) => {
  const theme = useAppTheme();
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.tips);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const favoriteTipIds = useSelector((state) => state.favorites.favoriteTipIds || []);
  const userName = useSelector((state) => state.auth.user?.firstName || state.auth.user?.username || 'Friend');
  const { todayIntakeMl, dailyGoalMl } = useSelector((state) => state.water);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchTips());
    }
  }, [dispatch, status]);

  const onRefresh = useCallback(() => {
    dispatch(fetchTips());
  }, [dispatch]);

  const goToTab = (routeName) => {
    const parent = navigation.getParent && navigation.getParent();
    if (parent) {
      parent.navigate(routeName);
    } else {
      navigation.navigate(routeName);
    }
  };

  const filtered = useMemo(
    () => (categoryFilter === 'all' ? items : items.filter((item) => item.status === categoryFilter)),
    [categoryFilter, items]
  );

  const renderItem = ({ item }) => (
    <TipCard
      tip={item}
      isFavorite={favoriteTipIds.includes(item.id)}
      onPress={() => navigation.navigate('TipDetails', { tip: item })}
    />
  );

  const listHeader = (
    <View style={{ marginBottom: 12 }}>
      <HeaderGreeting name={userName} />
      <WaterProgressCard total={todayIntakeMl} goal={dailyGoalMl} />
      <View style={styles.row}>
        <PrimaryButton
          title="Track exercise"
          icon="activity"
          variant="secondary"
          onPress={() => goToTab('Exercises')}
          style={{ flex: 1, marginRight: 8 }}
        />
        <PrimaryButton
          title="Add water"
          icon="droplet"
          variant="secondary"
          onPress={() => goToTab('Water')}
          style={{ flex: 1, marginLeft: 8 }}
        />
      </View>
      <View style={styles.sectionRow}>
        <Text style={[styles.sectionTitle, { color: theme.colors.textPrimary }]}>Wellness tips</Text>
        <View style={styles.sectionActions}>
          {['all', 'Hydration', 'Recovery', 'Mindfulness', 'Movement', 'Sleep', 'Nutrition'].map((cat) => {
            const active = categoryFilter === cat;
            return (
              <TouchableOpacity
                key={cat}
                onPress={() => setCategoryFilter(cat)}
                style={[
                  styles.filterPill,
                  {
                    backgroundColor: active ? theme.colors.primary : theme.colors.card,
                    borderColor: theme.colors.border,
                  },
                ]}
              >
                <Text style={{ color: active ? '#fff' : theme.colors.textSecondary, fontWeight: '700', fontSize: 12 }}>
                  {cat === 'all' ? 'All' : cat}
                </Text>
              </TouchableOpacity>
            );
          })}
          <PrimaryButton
            title="Refresh"
            icon="refresh-ccw"
            variant="secondary"
            onPress={() => dispatch(fetchTips())}
            style={styles.refreshBtn}
          />
        </View>
      </View>
    </View>
  );

  if (status === 'loading' && !items.length) {
    return (
      <View style={[styles.center, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator color={theme.colors.primary} size="large" />
        <Text style={{ color: theme.colors.textSecondary, marginTop: 10 }}>Loading tips...</Text>
      </View>
    );
  }

  if (status === 'failed') {
    return (
      <View style={[styles.center, { backgroundColor: theme.colors.background, padding: 20 }]}>
        <Text style={{ color: theme.colors.danger, marginBottom: 12 }}>{error || 'Something went wrong.'}</Text>
        <PrimaryButton title="Retry" icon="refresh-ccw" onPress={onRefresh} />
      </View>
    );
  }

  return (
    <FlatList
      style={{ backgroundColor: theme.colors.background }}
      contentContainerStyle={{ padding: 16 }}
      data={filtered}
      showsVerticalScrollIndicator={false}
      keyExtractor={(item) => item.id?.toString()}
      renderItem={renderItem}
      refreshControl={<RefreshControl refreshing={status === 'loading'} onRefresh={onRefresh} />}
      ListHeaderComponent={listHeader}
    />
  );
};

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 6,
    marginBottom: 10,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  refreshBtn: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  filterPill: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
  },
});

export default HomeScreen;
