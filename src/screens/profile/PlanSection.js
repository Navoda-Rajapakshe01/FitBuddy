// src/screens/profile/PlanSection.js
// Personalized plan generator UI embedded in profile.
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import PrimaryButton from '../../components/PrimaryButton';
import { useAppTheme } from '../../theme';
import { setGoals, generatePlan } from '../../store/slices/planSlice';

const Pill = ({ label, active, onPress }) => {
  const theme = useAppTheme();
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.pill,
        {
          backgroundColor: active ? theme.colors.primary : theme.colors.card,
          borderColor: theme.colors.border,
        },
      ]}
    >
      <Text style={{ color: active ? '#fff' : theme.colors.textSecondary, fontWeight: '700' }}>{label}</Text>
    </TouchableOpacity>
  );
};

const PlanSection = () => {
  const theme = useAppTheme();
  const dispatch = useDispatch();
  const goals = useSelector((state) => state.plan.goals);
  const plan = useSelector((state) => state.plan.weeklyPlan);

  const updateGoal = (changes) => {
    dispatch(setGoals({ ...goals, ...changes }));
  };

  const handleGenerate = () => {
    dispatch(generatePlan());
  };

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
      <Text style={[styles.title, { color: theme.colors.textPrimary }]}>Personalized plan</Text>
      <Text style={{ color: theme.colors.textSecondary, marginBottom: 8 }}>
        Choose goals and get a weekly suggestion. Adjust anytime.
      </Text>

      <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Goal</Text>
      <View style={styles.rowWrap}>
        {[
          { key: 'maintain', label: 'Maintain' },
          { key: 'strength', label: 'Build strength' },
          { key: 'conditioning', label: 'Improve cardio' },
        ].map((g) => (
          <Pill key={g.key} label={g.label} active={goals.goalType === g.key} onPress={() => updateGoal({ goalType: g.key })} />
        ))}
      </View>

      <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Focus</Text>
      <View style={styles.rowWrap}>
        {[
          { key: 'mobility', label: 'Mobility' },
          { key: 'strength', label: 'Strength' },
          { key: 'conditioning', label: 'Conditioning' },
        ].map((g) => (
          <Pill key={g.key} label={g.label} active={goals.focusArea === g.key} onPress={() => updateGoal({ focusArea: g.key })} />
        ))}
      </View>

      <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Days / week</Text>
      <View style={styles.rowWrap}>
        {[3, 4, 5, 6].map((d) => (
          <Pill key={d} label={`${d} days`} active={goals.daysPerWeek === d} onPress={() => updateGoal({ daysPerWeek: d })} />
        ))}
      </View>

      <PrimaryButton title="Generate plan" icon="list" onPress={handleGenerate} style={{ marginTop: 10 }} />

      <FlatList
        data={plan}
        keyExtractor={(item) => item.day}
        renderItem={({ item }) => (
          <View style={[styles.planItem, { borderColor: theme.colors.border }]}> 
            <Text style={{ color: theme.colors.textPrimary, fontWeight: '700' }}>{item.day}</Text>
            <Text style={{ color: theme.colors.textSecondary }}>{item.focus}</Text>
            {item.items?.map((task, idx) => (
              <Text key={idx} style={{ color: theme.colors.textSecondary, fontSize: 12 }}>• {task}</Text>
            ))}
          </View>
        )}
        style={{ marginTop: 10 }}
        scrollEnabled={false}
        contentContainerStyle={{ gap: 8 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 4,
  },
  label: {
    marginTop: 10,
    marginBottom: 6,
    fontWeight: '700',
    fontSize: 13,
  },
  rowWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
  },
  planItem: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 10,
  },
});

export default PlanSection;
