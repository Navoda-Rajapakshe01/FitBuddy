// src/screens/water/WaterTrackerScreen.js
// Daily water intake tracker with quick-add buttons and persistence.
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import PrimaryButton from '../../components/PrimaryButton';
import WaterProgressCard from '../../components/WaterProgressCard';
import { addWater, resetToday } from '../../store/slices/waterSlice';
import { useAppTheme } from '../../theme';

const WaterTrackerScreen = () => {
  const theme = useAppTheme();
  const dispatch = useDispatch();
  const { todayIntakeMl, dailyGoalMl } = useSelector((state) => state.water);
  const percent = Math.min(1, todayIntakeMl / dailyGoalMl || 0);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <WaterProgressCard total={todayIntakeMl} goal={dailyGoalMl} />

        <View style={styles.row}>
          <PrimaryButton
            title="+250 ml"
            icon="droplet"
            onPress={() => dispatch(addWater(250))}
            style={{ flex: 1, marginRight: 8 }}
          />
          <PrimaryButton
            title="+500 ml"
            icon="droplet"
            onPress={() => dispatch(addWater(500))}
            style={{ flex: 1, marginLeft: 8 }}
          />
        </View>

        <PrimaryButton
          title="Reset today"
          variant="secondary"
          icon="refresh-ccw"
          onPress={() => dispatch(resetToday())}
        />

      <Text style={{ color: theme.colors.textSecondary, marginTop: 16 }}>
        Today’s progress: {Math.round(percent * 100)}% of your {dailyGoalMl} ml goal.
      </Text>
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
  row: {
    flexDirection: 'row',
    marginBottom: 12,
  },
});

export default WaterTrackerScreen;
