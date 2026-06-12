import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const MONTHS = [
  'Month', 'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const DAYS = ['Day', ...Array.from({ length: 31 }, (_, i) => String(i + 1))];

const YEARS = [
  'Year',
  ...Array.from({ length: 80 }, (_, i) => String(2006 - i)),
];

// Simple inline picker for DOB (no native Picker dependency)
function DropdownPicker({ value, options, onSelect, style }) {
  const [open, setOpen] = useState(false);
  return (
    <View style={[styles.pickerWrapper, style]}>
      <TouchableOpacity
        style={styles.pickerButton}
        onPress={() => setOpen(!open)}
        activeOpacity={0.8}
      >
        <Text style={[styles.pickerText, value === options[0] && styles.pickerPlaceholder]}>
          {value}
        </Text>
        <Text style={styles.pickerCaret}>▾</Text>
      </TouchableOpacity>

      {open && (
        <View style={styles.dropdownList}>
          <ScrollView style={{ maxHeight: 160 }} nestedScrollEnabled>
            {options.slice(1).map((opt) => (
              <TouchableOpacity
                key={opt}
                style={styles.dropdownItem}
                onPress={() => { onSelect(opt); setOpen(false); }}
              >
                <Text style={styles.dropdownItemText}>{opt}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

export default function FacebookSignUpScreen({ navigation }) {
  const [firstName, setFirstName]     = useState('');
  const [lastName, setLastName]       = useState('');
  const [contact, setContact]         = useState('');
  const [password, setPassword]       = useState('');
  const [showPass, setShowPass]       = useState(false);
  const [month, setMonth]             = useState('Month');
  const [day, setDay]                 = useState('Day');
  const [year, setYear]               = useState('Year');
  const [gender, setGender]           = useState('');

  const genderOptions = ['Female', 'Male', 'Custom'];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Progress bar */}
      <View style={styles.progressTrack}>
        <View style={styles.progressFill} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Facebook logo */}
        <View style={styles.logoWrap}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoF}>f</Text>
          </View>
        </View>

        <Text style={styles.title}>Create a new account</Text>
        <Text style={styles.subtitle}>It's quick and easy.</Text>

        {/* Name row */}
        <View style={styles.row}>
          <TextInput
            style={[styles.input, styles.halfInput]}
            placeholder="First name"
            placeholderTextColor="#8a8d91"
            value={firstName}
            onChangeText={setFirstName}
            autoCapitalize="words"
          />
          <TextInput
            style={[styles.input, styles.halfInput]}
            placeholder="Last name"
            placeholderTextColor="#8a8d91"
            value={lastName}
            onChangeText={setLastName}
            autoCapitalize="words"
          />
        </View>

        {/* Contact */}
        <TextInput
          style={styles.input}
          placeholder="Mobile number or email address"
          placeholderTextColor="#8a8d91"
          value={contact}
          onChangeText={setContact}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {/* Password */}
        <View style={styles.passwordWrap}>
          <TextInput
            style={[styles.input, { flex: 1, marginBottom: 0 }]}
            placeholder="New password"
            placeholderTextColor="#8a8d91"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPass}
            autoCapitalize="none"
          />
          <TouchableOpacity
            style={styles.showHide}
            onPress={() => setShowPass(!showPass)}
          >
            <Text style={styles.showHideText}>{showPass ? 'Hide' : 'Show'}</Text>
          </TouchableOpacity>
        </View>

        {/* Date of birth */}
        <View style={styles.labelRow}>
          <Text style={styles.sectionLabel}>Date of birth</Text>
          <Text style={styles.whyLink}> Why do I need to provide this?</Text>
        </View>

        <View style={styles.row}>
          <DropdownPicker
            value={month}
            options={MONTHS}
            onSelect={setMonth}
            style={{ flex: 1.4 }}
          />
          <DropdownPicker
            value={day}
            options={DAYS}
            onSelect={setDay}
            style={{ flex: 1 }}
          />
          <DropdownPicker
            value={year}
            options={YEARS}
            onSelect={setYear}
            style={{ flex: 1.2 }}
          />
        </View>

        {/* Gender */}
        <View style={styles.labelRow}>
          <Text style={styles.sectionLabel}>Gender</Text>
          <Text style={styles.whyLink}> What's this?</Text>
        </View>

        <View style={[styles.row, { marginBottom: 16 }]}>
          {genderOptions.map((g) => (
            <TouchableOpacity
              key={g}
              style={[
                styles.genderPill,
                gender === g && styles.genderPillSelected,
              ]}
              onPress={() => setGender(g)}
              activeOpacity={0.85}
            >
              <Text
                style={[
                  styles.genderText,
                  gender === g && styles.genderTextSelected,
                ]}
              >
                {g}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Terms */}
        <Text style={styles.terms}>
          By clicking Sign Up, you agree to our{' '}
          <Text style={styles.link}>Terms</Text>,{' '}
          <Text style={styles.link}>Privacy Policy</Text> and{' '}
          <Text style={styles.link}>Cookies Policy</Text>. You may receive SMS
          notifications from us and can opt out at any time.
        </Text>

        {/* Sign Up button */}
        <TouchableOpacity
          style={styles.btnSignUp}
          activeOpacity={0.88}
          onPress={() => {}}
        >
          <Text style={styles.btnSignUpText}>Sign Up</Text>
        </TouchableOpacity>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Login link */}
        <View style={styles.loginRow}>
          <Text style={styles.loginText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation?.goBack?.()}>
            <Text style={[styles.loginText, styles.link, { fontWeight: '700' }]}>
              Log in
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
  },
  progressTrack: {
    height: 3,
    backgroundColor: '#e4e6ea',
    marginHorizontal: 20,
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 4,
  },
  progressFill: {
    width: '40%',
    height: '100%',
    backgroundColor: '#1877f2',
    borderRadius: 2,
  },
  scroll: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  // Logo
  logoWrap: {
    alignItems: 'center',
    marginTop: 14,
    marginBottom: 8,
  },
  logoCircle: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#1877f2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoF: {
    fontSize: 34,
    fontWeight: '700',
    color: '#fff',
    lineHeight: 42,
    marginLeft: 4,
  },

  // Headings
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1c1e21',
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#606770',
    textAlign: 'center',
    marginBottom: 20,
  },

  // Inputs
  row: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  input: {
    height: 44,
    borderWidth: 1,
    borderColor: '#ccd0d5',
    borderRadius: 6,
    paddingHorizontal: 12,
    fontSize: 15,
    color: '#1c1e21',
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  halfInput: {
    flex: 1,
    marginBottom: 0,
  },
  passwordWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccd0d5',
    borderRadius: 6,
    paddingRight: 12,
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  showHide: {
    paddingLeft: 8,
  },
  showHideText: {
    fontSize: 13,
    color: '#1877f2',
    fontWeight: '600',
  },

  // Labels
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#606770',
  },
  whyLink: {
    fontSize: 11,
    color: '#1877f2',
  },

  // DOB Picker
  pickerWrapper: {
    position: 'relative',
    zIndex: 10,
  },
  pickerButton: {
    height: 44,
    borderWidth: 1,
    borderColor: '#ccd0d5',
    borderRadius: 6,
    paddingHorizontal: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
  },
  pickerText: {
    fontSize: 13,
    color: '#1c1e21',
    flex: 1,
  },
  pickerPlaceholder: {
    color: '#8a8d91',
  },
  pickerCaret: {
    fontSize: 11,
    color: '#606770',
    marginLeft: 2,
  },
  dropdownList: {
    position: 'absolute',
    top: 46,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccd0d5',
    borderRadius: 6,
    zIndex: 999,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  dropdownItem: {
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#e4e6ea',
  },
  dropdownItemText: {
    fontSize: 13,
    color: '#1c1e21',
  },

  // Gender pills
  genderPill: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: '#ccd0d5',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  genderPillSelected: {
    borderColor: '#1877f2',
    backgroundColor: '#e7f3ff',
  },
  genderText: {
    fontSize: 14,
    color: '#1c1e21',
  },
  genderTextSelected: {
    color: '#1877f2',
    fontWeight: '600',
  },

  // Terms
  terms: {
    fontSize: 11.5,
    color: '#777',
    lineHeight: 17,
    textAlign: 'center',
    marginBottom: 18,
  },
  link: {
    color: '#1877f2',
  },

  // Sign Up button
  btnSignUp: {
    height: 46,
    backgroundColor: '#00a400',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  btnSignUpText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.2,
  },

  // Divider
  divider: {
    height: 1,
    backgroundColor: '#dddfe2',
    marginBottom: 18,
  },

  // Login row
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    fontSize: 14,
    color: '#606770',
  },
});
