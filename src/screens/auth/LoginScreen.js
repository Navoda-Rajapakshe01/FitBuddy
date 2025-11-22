// src/screens/auth/LoginScreen.js
// Displays the login form with validation and calls the DummyJSON auth endpoint.
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import PrimaryButton from '../../components/PrimaryButton';
import InputField from '../../components/InputField';
import { validateLogin } from '../../utils/validation';
import { clearAuthError, loginUser } from '../../store/slices/authSlice';
import { useAppTheme } from '../../theme';

const LoginScreen = ({ navigation }) => {
  const theme = useAppTheme();
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);
  const [form, setForm] = useState({ username: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    return () => {
      dispatch(clearAuthError());
    };
  }, [dispatch]);

  useEffect(() => {
    if (auth.status !== 'loading') setSubmitting(false);
  }, [auth.status]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    const validationErrors = validateLogin(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length) return;
    setSubmitting(true);
    const result = await dispatch(loginUser(form));
    if (loginUser.rejected.match(result)) {
      setSubmitting(false);
    }
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.colors.background }}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={[styles.heading, { color: theme.colors.textPrimary }]}>FitBuddy</Text>
      <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>Welcome back! Log in to continue.</Text>

      <InputField
        label="Username"
        placeholder="Enter username"
        autoCapitalize="none"
        value={form.username}
        onChangeText={(text) => handleChange('username', text)}
        error={errors.username}
        style={styles.field}
      />
      <InputField
        label="Password"
        placeholder="Enter password"
        secureTextEntry
        value={form.password}
        onChangeText={(text) => handleChange('password', text)}
        error={errors.password}
        style={styles.field}
      />

      {auth.error ? <Text style={[styles.errorText, { color: theme.colors.danger }]}>{auth.error}</Text> : null}

      <PrimaryButton
        title={submitting ? 'Logging in...' : 'Login'}
        onPress={handleSubmit}
        disabled={submitting || auth.status === 'loading'}
        icon={submitting ? undefined : 'log-in'}
        style={{ marginTop: 8 }}
      />

      {auth.status === 'loading' && (
        <View style={{ marginTop: 12 }}>
          <ActivityIndicator color={theme.colors.primary} />
        </View>
      )}

      <View style={styles.footerRow}>
        <Text style={{ color: theme.colors.textSecondary }}>Don’t have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
          <Text style={[styles.link, { color: theme.colors.primary }]}> Register</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'center',
  },
  heading: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 20,
  },
  field: {
    marginBottom: 14,
  },
  footerRow: {
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
  },
  link: {
    fontWeight: '700',
  },
  errorText: {
    marginBottom: 10,
  },
});

export default LoginScreen;
