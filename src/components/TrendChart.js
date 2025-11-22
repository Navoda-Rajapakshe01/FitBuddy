// src/components/TrendChart.js
// Minimal bar chart for weekly/monthly summaries.
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAppTheme } from '../theme';

const TrendChart = ({ data = [], title, unit = '', height = 80 }) => {
  const theme = useAppTheme();
  const max = Math.max(...data.map((d) => d.value), 1);
  const barWidth = Math.max(5, Math.floor(140 / Math.max(data.length, 1)));

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
      {title ? <Text style={[styles.title, { color: theme.colors.textPrimary }]}>{title}</Text> : null}
      <View style={styles.chartRow}>
        {data.map((item) => {
          const barHeight = Math.max(6, Math.round((item.value / max) * height));
          return (
            <View key={item.key} style={styles.barWrapper}>
              <View
                style={[
                  styles.bar,
                  {
                    height: barHeight,
                    backgroundColor: theme.colors.primary,
                    width: barWidth,
                  },
                ]}
              />
              <Text style={[styles.label, { color: theme.colors.textSecondary }]}>{item.key.slice(5)}</Text>
            </View>
          );
        })}
      </View>
      <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
        Peak {unit}: {max} {unit}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
  },
  title: {
    fontWeight: '700',
    marginBottom: 8,
  },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
    paddingVertical: 6,
  },
  barWrapper: {
    alignItems: 'center',
    flex: 1,
  },
  bar: {
    width: 12,
    borderRadius: 6,
  },
  label: {
    fontSize: 10,
    marginTop: 4,
  },
  subtitle: {
    marginTop: 6,
    fontSize: 12,
  },
});

export default TrendChart;
