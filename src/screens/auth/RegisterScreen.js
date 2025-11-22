// src/screens/auth/RegisterScreen.js
// Registration form with validation and dummy API call.
import React, { useEffect, useState } from 'react';
import { ScrollView, Text, StyleSheet, View, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import InputField from '../../components/InputField';
import PrimaryButton from '../../components/PrimaryButton';
import { validateRegister } from '../../utils/validation';
import { clearAuthError, registerUser } from '../../store/slices/authSlice';
import { useAppTheme } from '../../theme';

const RegisterScreen = ({ navigation }) => {
  const theme = useAppTheme();
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    return () => dispatch(clearAuthError());
  }, [dispatch]);

  useEffect(() => {
    if (auth.status !== 'loading') setSubmitting(false);
  }, [auth.status]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    const validationErrors = validateRegister(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length) return;

    setSubmitting(true);
    const result = await dispatch(registerUser(form));
    if (registerUser.rejected.match(result)) {
      setSubmitting(false);
    }
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.colors.background }}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={[styles.heading, { color: theme.colors.textPrimary }]}>Create your account</Text>
      <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>Join FitBuddy to keep your wellness on track.</Text>

      <InputField
        label="Full name"
        placeholder="e.g. Jamie Lee"
        value={form.fullName}
        onChangeText={(text) => handleChange('fullName', text)}
        error={errors.fullName}
        style={styles.field}
      />
      <InputField
        label="Email"
        placeholder="name@email.com"
        keyboardType="email-address"
        autoCapitalize="none"
        value={form.email}
        onChangeText={(text) => handleChange('email', text)}
        error={errors.email}
        style={styles.field}
      />
      <InputField
        label="Username"
        placeholder="Choose a username"
        autoCapitalize="none"
        value={form.username}
        onChangeText={(text) => handleChange('username', text)}
        error={errors.username}
        style={styles.field}
      />
      <InputField
        label="Password"
        placeholder="Minimum 6 characters"
        secureTextEntry
        value={form.password}
        onChangeText={(text) => handleChange('password', text)}
        error={errors.password}
        style={styles.field}
      />
      <InputField
        label="Confirm password"
        placeholder="Re-enter password"
        secureTextEntry
        value={form.confirmPassword}
        onChangeText={(text) => handleChange('confirmPassword', text)}
        error={errors.confirmPassword}
        style={styles.field}
      />

      {auth.error ? <Text style={[styles.errorText, { color: theme.colors.danger }]}>{auth.error}</Text> : null}

      <PrimaryButton
        title={submitting ? 'Creating account...' : 'Register'}
        onPress={handleSubmit}
        icon="user-plus"
        disabled={submitting || auth.status === 'loading'}
      />
      {auth.status === 'loading' && (
        <View style={{ marginTop: 12 }}>
          <ActivityIndicator color={theme.colors.primary} />
        </View>
      )}

      <View style={styles.footerRow}>
        <Text style={{ color: theme.colors.textSecondary }}>Already have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={[styles.link, { color: theme.colors.primary }]}> Login</Text>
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
    fontSize: 24,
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

export default RegisterScreen;
