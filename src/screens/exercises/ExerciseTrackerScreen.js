// src/screens/exercises/ExerciseTrackerScreen.js
// Lists predefined workouts and allows toggling completion for the current day.
import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import ExerciseCard from '../../components/ExerciseCard';
import PrimaryButton from '../../components/PrimaryButton';
import { toggleExerciseCompleted, fetchExercises } from '../../store/slices/exerciseSlice';
import { selectRoutine, setProgress } from '../../store/slices/guidedSlice';
import { useAppTheme } from '../../theme';
import GuidedWorkoutCard from '../../components/GuidedWorkoutCard';

const ExerciseTrackerScreen = () => {
  const theme = useAppTheme();
  const dispatch = useDispatch();
  const { workouts, completedToday, status } = useSelector((state) => state.exercise);
  const { routines, selectedId, progress } = useSelector((state) => state.guided);
  const completedCount = Object.values(completedToday).filter(Boolean).length;
  const selectedRoutine = routines.find((r) => r.id === selectedId) || routines[0];
  const routineProgress = progress[selectedRoutine?.id] || { currentIndex: 0, phase: 'work', remaining: selectedRoutine?.steps?.[0]?.durationSec || 0 };

  useEffect(() => {
    dispatch(fetchExercises());
  }, [dispatch]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <View style={styles.headerRow}>
          <Text style={[styles.heading, { color: theme.colors.textPrimary }]}>
            You have completed {completedCount}/{workouts.length} workouts today
          </Text>
          <PrimaryButton
            title="Refresh"
            icon="refresh-ccw"
            variant="secondary"
            onPress={() => dispatch(fetchExercises())}
            style={styles.refreshBtn}
          />
        </View>
        <View style={styles.routineRow}>
          {routines.map((r) => {
            const active = r.id === selectedRoutine.id;
            return (
              <PrimaryButton
                key={r.id}
                title={r.name}
                variant={active ? 'primary' : 'secondary'}
                onPress={() => dispatch(selectRoutine(r.id))}
                style={[styles.routineBtn, active && { borderColor: theme.colors.primary }]}
              />
            );
          })}
        </View>
        {selectedRoutine ? (
          <GuidedWorkoutCard
            routine={selectedRoutine}
            suggestions={workouts}
            persistedState={routineProgress}
            onProgressChange={(p) => dispatch(setProgress({ id: selectedRoutine.id, progress: p }))}
          />
        ) : null}
        {status === 'loading' && !workouts.length ? (
          <ActivityIndicator color={theme.colors.primary} />
        ) : (
          <FlatList
            data={workouts}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <ExerciseCard
                exercise={item}
                isCompleted={!!completedToday[item.id]}
                onToggle={() => dispatch(toggleExerciseCompleted(item.id))}
              />
            )}
            contentContainerStyle={{ paddingBottom: 30 }}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 12,
  },
  heading: {
    fontSize: 18,
    fontWeight: '700',
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  refreshBtn: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  routineRow: {
    flexDirection: 'column',
    gap: 8,
    marginBottom: 10,
  },
  routineBtn: {
    alignSelf: 'stretch',
  },
});

export default ExerciseTrackerScreen;
