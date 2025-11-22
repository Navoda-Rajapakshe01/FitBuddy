// src/components/GuidedWorkoutCard.js
// Simple guided routine player with timers, rest handling, progress, and swap suggestion.
import React, { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useAppTheme } from '../theme';
import PrimaryButton from './PrimaryButton';

const GuidedWorkoutCard = ({ routine, suggestions = [], onSwap, persistedState, onProgressChange }) => {
  const theme = useAppTheme();
  const steps = useMemo(() => routine?.steps || [], [routine]);
  const [isRunning, setIsRunning] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(persistedState?.currentIndex || 0);
  const [phase, setPhase] = useState(persistedState?.phase || 'work');
  const [remaining, setRemaining] = useState(
    persistedState?.remaining ?? steps[0]?.durationSec ?? 0
  );
  const [swapTip, setSwapTip] = useState(null);
  const lastSentRef = useRef({});

  const totalSteps = steps.length;
  const currentStep = useMemo(() => steps[currentIndex] || {}, [steps, currentIndex]);
  const progress = totalSteps ? Math.round(((currentIndex + (phase === 'rest' ? 0.5 : 0)) / totalSteps) * 100) : 0;

  const advance = useCallback(() => {
    const nextIndex = currentIndex + 1;
    if (phase === 'work' && currentStep.restSec) {
      setPhase('rest');
      setRemaining(currentStep.restSec);
      return;
    }
    if (nextIndex >= totalSteps) {
      setIsRunning(false);
      setPhase('done');
      setRemaining(0);
      return;
    }
    setCurrentIndex(nextIndex);
    setPhase('work');
    setRemaining(steps[nextIndex]?.durationSec || 0);
  }, [currentIndex, phase, currentStep, steps, totalSteps]);

  // Sync incoming persisted state when routine changes
  useEffect(() => {
    if (!persistedState) return;
    const ci = persistedState.currentIndex || 0;
    const ph = persistedState.phase || 'work';
    const rem =
      persistedState.remaining !== undefined
        ? persistedState.remaining
        : steps[ci]?.durationSec || 0;
    const needsUpdate = ci !== currentIndex || ph !== phase || rem !== remaining;
    if (needsUpdate) {
      setCurrentIndex(ci);
      setPhase(ph);
      setRemaining(rem);
      setIsRunning(false); // always pause on resume for safety
    }
  }, [persistedState, steps, currentIndex, phase, remaining]);

  useEffect(() => {
    if (!isRunning) return undefined;
    const timer = setInterval(() => {
      setRemaining((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isRunning]);

  useEffect(() => {
    if (!isRunning) return;
    if (remaining > 0) return;
    advance();
  }, [remaining, isRunning, advance]);

  useEffect(() => {
    if (!onProgressChange) return;
    if (!isRunning && phase !== 'done') return;
    const payload = { currentIndex, phase, remaining };
    const last = lastSentRef.current || {};
    if (
      last.currentIndex === payload.currentIndex &&
      last.phase === payload.phase &&
      last.remaining === payload.remaining
    ) {
      return;
    }
    lastSentRef.current = payload;
    onProgressChange(payload);
  }, [currentIndex, phase, remaining, onProgressChange, isRunning]);

  const reset = () => {
    setIsRunning(false);
    setCurrentIndex(0);
    setPhase('work');
    setRemaining(steps[0]?.durationSec || 0);
    setSwapTip(null);
  };

  const handleSwap = () => {
    const choice = suggestions[Math.floor(Math.random() * Math.max(suggestions.length, 1))];
    if (choice) setSwapTip(choice.name || choice.title);
    if (onSwap) onSwap(choice);
  };

  const phaseLabel = phase === 'rest' ? 'Rest' : phase === 'done' ? 'Done' : 'Go';

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
      <View style={styles.headerRow}>
        <Text style={[styles.title, { color: theme.colors.textPrimary }]}>{routine?.name || 'Guided session'}</Text>
        <TouchableOpacity onPress={handleSwap} style={styles.swapRow}>
          <Feather name="refresh-ccw" size={14} color={theme.colors.primary} />
          <Text style={{ color: theme.colors.primary, marginLeft: 6, fontWeight: '700' }}>Swap exercise</Text>
        </TouchableOpacity>
      </View>
      <Text style={{ color: theme.colors.textSecondary }}>{routine?.description}</Text>

      <View style={[styles.currentStep, { borderColor: theme.colors.border }]}>
        <Text style={[styles.stepLabel, { color: theme.colors.textSecondary }]}>Step {currentIndex + 1}/{totalSteps}</Text>
        <Text style={[styles.stepTitle, { color: theme.colors.textPrimary }]}>{currentStep.title}</Text>
        <Text style={{ color: theme.colors.textSecondary }}>{currentStep.cue}</Text>
        <View style={styles.timerRow}>
          <Feather name={phase === 'rest' ? 'clock' : 'activity'} size={16} color={theme.colors.primary} />
          <Text style={{ color: theme.colors.textPrimary, marginLeft: 6, fontWeight: '700' }}>
            {phaseLabel}: {remaining}s
          </Text>
        </View>
        <View style={[styles.progressBar, { backgroundColor: theme.colors.border }]}> 
          <View style={[styles.progressFill, { width: `${progress}%`, backgroundColor: theme.colors.primary }]} />
        </View>
      </View>

      {swapTip ? (
        <Text style={{ color: theme.colors.textSecondary, marginBottom: 8 }}>
          Try swapping with: <Text style={{ color: theme.colors.textPrimary, fontWeight: '700' }}>{swapTip}</Text>
        </Text>
      ) : null}

      <View style={styles.buttonRow}>
        <PrimaryButton
          title={isRunning ? 'Pause' : phase === 'done' ? 'Restart' : 'Start'}
          icon={isRunning ? 'pause-circle' : 'play-circle'}
          onPress={() => {
            if (phase === 'done') return reset();
            setIsRunning((prev) => !prev);
            if (phase === 'done') setPhase('work');
          }}
          style={{ flex: 1, marginRight: 8 }}
          variant="primary"
        />
        <PrimaryButton
          title="Reset"
          icon="repeat"
          onPress={reset}
          variant="secondary"
          style={{ flex: 1, marginLeft: 8 }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
  },
  swapRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currentStep: {
    marginTop: 10,
    padding: 12,
    borderWidth: 1,
    borderRadius: 12,
  },
  stepLabel: {
    fontSize: 12,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  timerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 6,
  },
  progressBar: {
    height: 8,
    borderRadius: 8,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 12,
  },
});

export default GuidedWorkoutCard;
