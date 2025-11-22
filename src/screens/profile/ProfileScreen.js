// src/screens/profile/ProfileScreen.js
// Displays user info, stats summary, theme toggle, and logout control.
import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, Switch, ScrollView, TouchableOpacity, Share } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import PrimaryButton from '../../components/PrimaryButton';
import { logout } from '../../store/slices/authSlice';
import { toggleTheme } from '../../store/slices/themeSlice';
import { clearFavorites } from '../../store/slices/favoritesSlice';
import { clearWaterHistory } from '../../store/slices/waterSlice';
import { resetExercises } from '../../store/slices/exerciseSlice';
import { useAppTheme } from '../../theme';
import TrendChart from '../../components/TrendChart';
import { computeStreak, lastNDaysSeries, computeTrend, badgeForStreak } from '../../utils/statsUtils';
import PlanSection from './PlanSection';
import ChallengeCard from '../../components/ChallengeCard';
import BuddyRow from '../../components/BuddyRow';
import { markChallengeComplete, toggleJoinChallenge, toggleReminders } from '../../store/slices/socialSlice';

const ProfileScreen = () => {
  const theme = useAppTheme();
  const dispatch = useDispatch();
  const [chartRange, setChartRange] = useState(7);
  const { user } = useSelector((state) => state.auth);
  const favoriteCount = useSelector((state) => state.favorites.favoriteTipIds.length);
  const { todayIntakeMl, history } = useSelector((state) => state.water);
  const completedToday = useSelector((state) => state.exercise.completedToday);
  const exerciseHistory = useSelector((state) => state.exercise.history);
  const themeMode = useSelector((state) => state.theme.mode);
  const social = useSelector((state) => state.social);

  const historyValues = Object.values(history || {});
  const averageWater = historyValues.length
    ? Math.round(historyValues.reduce((sum, v) => sum + v, 0) / historyValues.length)
    : todayIntakeMl;
  const workoutsDone = Object.values(completedToday).filter(Boolean).length;

  const waterSeries = useMemo(() => lastNDaysSeries(history, chartRange), [history, chartRange]);
  const exerciseSeries = useMemo(() => lastNDaysSeries(exerciseHistory, chartRange), [exerciseHistory, chartRange]);
  const waterStreak = computeStreak(history, (v) => v > 0);
  const exerciseStreak = computeStreak(exerciseHistory, (v) => v > 0);
  const hydrationBadge = badgeForStreak(waterStreak);
  const workoutBadge = badgeForStreak(exerciseStreak);
  const waterTrend = computeTrend(waterSeries);
  const exerciseTrend = computeTrend(exerciseSeries);

  const handleLogout = () => {
    dispatch(clearFavorites());
    dispatch(clearWaterHistory());
    dispatch(resetExercises());
    dispatch(logout());
  };

  const shareStreak = async () => {
    const message = `I’m on a ${Math.max(waterStreak, exerciseStreak)}-day streak on FitBuddy! Hydration: ${waterStreak}d, Workouts: ${exerciseStreak}d. Join me!`;
    try {
      await Share.share({ message });
    } catch (_e) {}
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView
        style={{ flex: 1, backgroundColor: theme.colors.background }}
        contentContainerStyle={[styles.container, { backgroundColor: theme.colors.background }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Text style={[styles.name, { color: theme.colors.textPrimary }]}>
            {user?.firstName || user?.username || 'User'}
          </Text>
          <Text style={{ color: theme.colors.textSecondary }}>{user?.email || 'No email available'}</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
            <Text style={[styles.statValue, { color: theme.colors.textPrimary }]}>{favoriteCount}</Text>
            <Text style={{ color: theme.colors.textSecondary }}>Favourite tips</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
            <Text style={[styles.statValue, { color: theme.colors.textPrimary }]}>{workoutsDone}</Text>
            <Text style={{ color: theme.colors.textSecondary }}>Workouts today</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
            <Text style={[styles.statValue, { color: theme.colors.textPrimary }]}>{averageWater} ml</Text>
            <Text style={{ color: theme.colors.textSecondary }}>Avg water</Text>
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <View style={styles.switchRow}>
            <Text style={{ color: theme.colors.textPrimary, fontWeight: '700' }}>Dark mode</Text>
            <Switch
              value={themeMode === 'dark'}
              onValueChange={() => dispatch(toggleTheme())}
              thumbColor={themeMode === 'dark' ? theme.colors.primary : '#fff'}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary + '70' }}
            />
          </View>
        </View>

        <PlanSection />

        <View style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <View style={styles.insightsHeader}>
            <Text style={[styles.sectionTitle, { color: theme.colors.textPrimary }]}>Challenges & buddies</Text>
            <TouchableOpacity onPress={() => dispatch(toggleReminders())}>
              <Text style={{ color: theme.colors.primary, fontWeight: '700' }}>
                Reminders {social.remindersEnabled ? 'On' : 'Off'}
              </Text>
            </TouchableOpacity>
          </View>
          {social.challenges.map((c) => (
            <ChallengeCard
              key={c.id}
              challenge={c}
              onToggleJoin={() => dispatch(toggleJoinChallenge(c.id))}
              onComplete={() => dispatch(markChallengeComplete(c.id))}
            />
          ))}
          <Text style={[styles.subtle, { color: theme.colors.textSecondary, marginTop: 6 }]}>Accountability buddies</Text>
          {social.buddies.map((b) => (
            <BuddyRow key={b.id} buddy={b} />
          ))}
          <PrimaryButton
            title="Share streak"
            icon="share-2"
            variant="secondary"
            onPress={shareStreak}
            style={{ marginTop: 10 }}
          />
        </View>

        <View style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <View style={styles.insightsHeader}>
            <Text style={[styles.sectionTitle, { color: theme.colors.textPrimary }]}>Insights</Text>
            <View style={styles.toggleRow}>
              {[7, 30].map((range) => {
                const active = chartRange === range;
                return (
                  <TouchableOpacity
                    key={range}
                    onPress={() => setChartRange(range)}
                    style={[
                      styles.rangePill,
                      {
                        backgroundColor: active ? theme.colors.primary : theme.colors.card,
                        borderColor: theme.colors.border,
                      },
                    ]}
                  >
                    <Text style={{ color: active ? '#fff' : theme.colors.textSecondary, fontWeight: '700' }}>
                      {range}d
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
          <TrendChart data={waterSeries} title={`Hydration (${chartRange}d)`} unit="ml" />
          <TrendChart data={exerciseSeries} title={`Workouts (${chartRange}d)`} unit="sessions" />
          <View style={styles.badgeRow}>
            <Text style={{ color: theme.colors.textSecondary }}>
              Water streak: {waterStreak} day(s){hydrationBadge ? ` • ${hydrationBadge}` : ''}
            </Text>
            <Text style={{ color: theme.colors.textSecondary }}>
              Workout streak: {exerciseStreak} day(s){workoutBadge ? ` • ${workoutBadge}` : ''}
            </Text>
          </View>
          {(waterTrend < -15 || exerciseTrend < -15) && (
            <View style={[styles.alert, { backgroundColor: theme.colors.danger + '20', borderColor: theme.colors.danger }]}>
              <Text style={{ color: theme.colors.danger, fontWeight: '700' }}>Reminder</Text>
              <Text style={{ color: theme.colors.danger }}>
                Your recent trend is dipping. Try a quick walk and a glass of water today.
              </Text>
            </View>
          )}
        </View>

        <PrimaryButton
          title="Logout"
          icon="log-out"
          variant="secondary"
          onPress={handleLogout}
          style={{ marginTop: 20 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingTop: 12,
    paddingBottom: 28,
  },
  card: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 14,
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 14,
  },
  statCard: {
    flex: 1,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 4,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  insightsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 8,
  },
  rangePill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
  },
  badgeRow: {
    gap: 4,
    marginTop: 4,
  },
  alert: {
    marginTop: 10,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  subtle: {
    fontSize: 12,
    marginTop: 4,
  },
});

export default ProfileScreen;
