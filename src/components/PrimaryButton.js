// src/components/PrimaryButton.js
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useAppTheme } from '../theme';

const PrimaryButton = ({ title, onPress, disabled, style, icon, variant = 'primary' }) => {
  const theme = useAppTheme();
  const backgroundColor = disabled
    ? theme.colors.muted
    : variant === 'secondary'
    ? theme.colors.card
    : theme.colors.primary;
  const textColor = variant === 'secondary' ? theme.colors.textPrimary : '#fff';

  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor }, style, { borderColor: theme.colors.border }]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <View style={styles.content}>
        {icon && <Feather name={icon} size={18} color={textColor} style={styles.icon} />}
        <Text style={[styles.title, { color: textColor, fontSize: theme.typography.body }]}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginRight: 8,
  },
  title: {
    fontWeight: '600',
  },
});

export default PrimaryButton;
