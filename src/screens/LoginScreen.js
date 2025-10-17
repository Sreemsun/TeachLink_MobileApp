import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  Modal,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Logo from '../components/Logo';
import { teacherDB } from '../database/database';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSignUpModal, setShowSignUpModal] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null); // 'teacher' or 'administrator'
  
  // Sign up fields
  const [signUpName, setSignUpName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [signUpSubject, setSignUpSubject] = useState('');
  const [signUpPhone, setSignUpPhone] = useState('');
  const [showSignUpPassword, setShowSignUpPassword] = useState(false);

  const handleLogin = async () => {
    // Validation
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }

    setIsLoading(true);
    
    try {
      // Check database for user
      const teacher = await teacherDB.login(email, password);
      
      if (teacher) {
        // Save teacher data
        await AsyncStorage.setItem('teacherId', teacher.id.toString());
        await AsyncStorage.setItem('teacherName', teacher.name);
        await AsyncStorage.setItem('teacherEmail', teacher.email);
        
        navigation.replace('Main');
      } else {
        Alert.alert(
          'Login Failed',
          'Invalid email or password.\n\nDemo credentials:\nEmail: johnson@school.edu\nPassword: password123'
        );
      }
    } catch (error) {
      console.error('Login error:', error);
      Alert.alert('Error', 'Failed to login. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = async () => {
    // Validation
    if (!signUpName || !signUpEmail || !signUpPassword || !signUpSubject) {
      Alert.alert('Error', 'Please fill in all required fields (Name, Email, Password, Subject)');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(signUpEmail)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    // Password validation
    if (signUpPassword.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters long');
      return;
    }

    setIsLoading(true);
    
    try {
      // Register new teacher
      await teacherDB.register(signUpName, signUpEmail, signUpSubject, signUpPassword, signUpPhone);
      
      Alert.alert(
        'Success!',
        'Account created successfully! You can now login with your credentials.',
        [
          {
            text: 'OK',
            onPress: () => {
              // Close modal and pre-fill login
              setShowSignUpModal(false);
              setEmail(signUpEmail);
              setPassword(signUpPassword);
              // Clear sign up fields
              setSignUpName('');
              setSignUpEmail('');
              setSignUpPassword('');
              setSignUpSubject('');
              setSignUpPhone('');
            }
          }
        ]
      );
    } catch (error) {
      console.error('Sign up error:', error);
      Alert.alert('Error', 'Failed to create account. Email may already exist.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <StatusBar barStyle="light-content" backgroundColor="#8B1538" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header with Logo */}
        <View style={styles.header}>
          <Logo size={120} />
          <Text style={styles.appName}>TeachLink</Text>
          <Text style={styles.tagline}>Education Management Platform</Text>
        </View>

        {/* Login Form */}
        <View style={styles.formContainer}>
          <Text style={styles.welcomeText}>Welcome Back!</Text>
          <Text style={styles.subtitle}>
            {selectedRole ? `Sign in as ${selectedRole === 'teacher' ? 'Teacher' : 'Administrator'}` : 'Select your role to continue'}
          </Text>

          {!selectedRole ? (
            // Role Selection Screen
            <>
              <View style={styles.roleSelectionContainer}>
                <Text style={styles.roleSelectionTitle}>I am a:</Text>
                
                <TouchableOpacity
                  style={styles.roleCard}
                  onPress={() => setSelectedRole('teacher')}>
                  <View style={styles.roleIconContainer}>
                    <Icon name="school" size={50} color="#8B1538" />
                  </View>
                  <Text style={styles.roleCardTitle}>Teacher</Text>
                  <Text style={styles.roleCardSubtitle}>
                    Access lesson plans, resources, and classroom tools
                  </Text>
                  <View style={styles.roleCardArrow}>
                    <Icon name="arrow-right" size={24} color="#8B1538" />
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.roleCard}
                  onPress={() => setSelectedRole('administrator')}>
                  <View style={styles.roleIconContainer}>
                    <Icon name="shield-account" size={50} color="#8B1538" />
                  </View>
                  <Text style={styles.roleCardTitle}>Administrator</Text>
                  <Text style={styles.roleCardSubtitle}>
                    Manage school operations and oversee educational programs
                  </Text>
                  <View style={styles.roleCardArrow}>
                    <Icon name="arrow-right" size={24} color="#8B1538" />
                  </View>
                </TouchableOpacity>
              </View>
            </>
          ) : (
            // Login Form Screen
            <>
              {/* Back Button */}
              <TouchableOpacity 
                style={styles.backButton}
                onPress={() => setSelectedRole(null)}>
                <Icon name="arrow-left" size={24} color="#8B1538" />
                <Text style={styles.backButtonText}>Change Role</Text>
              </TouchableOpacity>

              {/* Role Badge */}
              <View style={styles.roleBadge}>
                <Icon 
                  name={selectedRole === 'teacher' ? 'school' : 'shield-account'} 
                  size={20} 
                  color="#FFF" 
                />
                <Text style={styles.roleBadgeText}>
                  {selectedRole === 'teacher' ? 'Teacher' : 'Administrator'}
                </Text>
              </View>

              {/* Email Input */}
              <View style={styles.inputContainer}>
                <Icon name="email" size={20} color="#9CA3AF" style={styles.inputIcon} />
                <TextInput
                  style={styles.inputWithIcon}
                  placeholder="Email Address"
                  placeholderTextColor="#9CA3AF"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              {/* Password Input */}
              <View style={styles.inputContainer}>
                <Icon name="lock" size={20} color="#9CA3AF" style={styles.inputIcon} />
                <TextInput
                  style={styles.inputWithIcon}
                  placeholder="Password"
                  placeholderTextColor="#9CA3AF"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity 
                  style={styles.eyeIcon}
                  onPress={() => setShowPassword(!showPassword)}>
                  <Icon 
                    name={showPassword ? 'eye' : 'eye-off'} 
                    size={20} 
                    color="#9CA3AF" 
                  />
                </TouchableOpacity>
              </View>

              {/* Forgot Password */}
              <TouchableOpacity style={styles.forgotPassword}>
                <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
              </TouchableOpacity>

              {/* Login Button */}
              <TouchableOpacity 
                style={[styles.loginButton, isLoading && styles.loginButtonDisabled]} 
                onPress={handleLogin}
                disabled={isLoading}>
                <Text style={styles.loginButtonText}>
                  {isLoading ? 'Signing In...' : 'Sign In'}
                </Text>
              </TouchableOpacity>

              {/* Sign Up Link */}
              <View style={styles.signUpContainer}>
                <Text style={styles.signUpText}>Don't have an account? </Text>
                <TouchableOpacity onPress={() => setShowSignUpModal(true)}>
                  <Text style={styles.signUpLink}>Sign Up</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>

        {/* Sign Up Modal */}
        <Modal
          visible={showSignUpModal}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setShowSignUpModal(false)}>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <ScrollView showsVerticalScrollIndicator={false}>
                {/* Modal Header */}
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>Create Account</Text>
                  <TouchableOpacity 
                    style={styles.closeButton}
                    onPress={() => setShowSignUpModal(false)}>
                    <Text style={styles.closeButtonText}>✕</Text>
                  </TouchableOpacity>
                </View>

                {/* Sign Up Form */}
                <View style={styles.modalForm}>
                  {/* Name Input */}
                  <View style={styles.inputContainer}>
                    <TextInput
                      style={styles.input}
                      placeholder="Full Name"
                      placeholderTextColor="#9CA3AF"
                      value={signUpName}
                      onChangeText={setSignUpName}
                      autoCapitalize="words"
                    />
                  </View>

                  {/* Email Input */}
                  <View style={styles.inputContainer}>
                    <TextInput
                      style={styles.input}
                      placeholder="Email Address"
                      placeholderTextColor="#9CA3AF"
                      value={signUpEmail}
                      onChangeText={setSignUpEmail}
                      keyboardType="email-address"
                      autoCapitalize="none"
                    />
                  </View>

                  {/* Password Input */}
                  <View style={styles.inputContainer}>
                    <TextInput
                      style={styles.input}
                      placeholder="Password (min 6 characters)"
                      placeholderTextColor="#9CA3AF"
                      value={signUpPassword}
                      onChangeText={setSignUpPassword}
                      secureTextEntry={!showSignUpPassword}
                    />
                    <TouchableOpacity 
                      style={styles.eyeIcon}
                      onPress={() => setShowSignUpPassword(!showSignUpPassword)}>
                      <Icon 
                        name={showSignUpPassword ? 'eye' : 'eye-off'} 
                        size={20} 
                        color="#9CA3AF" 
                      />
                    </TouchableOpacity>
                  </View>

                  {/* Subject Input */}
                  <View style={styles.inputContainer}>
                    <TextInput
                      style={styles.input}
                      placeholder="Subject (e.g., Mathematics)"
                      placeholderTextColor="#9CA3AF"
                      value={signUpSubject}
                      onChangeText={setSignUpSubject}
                      autoCapitalize="words"
                    />
                  </View>

                  {/* Phone Input */}
                  <View style={styles.inputContainer}>
                    <TextInput
                      style={styles.input}
                      placeholder="Phone Number (Optional)"
                      placeholderTextColor="#9CA3AF"
                      value={signUpPhone}
                      onChangeText={setSignUpPhone}
                      keyboardType="phone-pad"
                    />
                  </View>

                  {/* Submit Button */}
                  <TouchableOpacity 
                    style={[styles.loginButton, isLoading && styles.loginButtonDisabled]} 
                    onPress={handleSignUp}
                    disabled={isLoading}>
                    <Text style={styles.loginButtonText}>
                      {isLoading ? 'Creating Account...' : 'Create Account'}
                    </Text>
                  </TouchableOpacity>

                  {/* Cancel Button */}
                  <TouchableOpacity 
                    style={styles.cancelButton}
                    onPress={() => setShowSignUpModal(false)}>
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </TouchableOpacity>
                </View>
              </ScrollView>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8B1538',
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 40,
  },
  appName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFF',
    marginTop: 16,
  },
  tagline: {
    fontSize: 14,
    color: '#E0E7FF',
    marginTop: 8,
  },
  formContainer: {
    flex: 1,
    backgroundColor: '#FFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 24,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 32,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    paddingVertical: 16,
    fontSize: 16,
    color: '#1F2937',
  },
  eyeIcon: {
    padding: 4,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  forgotPasswordText: {
    color: '#8B1538',
    fontSize: 14,
    fontWeight: '600',
  },
  loginButton: {
    backgroundColor: '#8B1538',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  loginButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 8,
  },
  loginButtonDisabled: {
    opacity: 0.6,
  },
  quickLoginContainer: {
    marginTop: 8,
    marginBottom: 24,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  dividerText: {
    marginHorizontal: 16,
    color: '#6B7280',
    fontSize: 14,
  },
  quickLoginButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickLoginButton: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    paddingVertical: 20,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  quickLoginText: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '600',
  },
  signUpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signUpText: {
    color: '#6B7280',
    fontSize: 14,
  },
  signUpLink: {
    color: '#8B1538',
    fontSize: 14,
    fontWeight: 'bold',
  },
  // Role Selection Styles
  roleSelectionContainer: {
    marginTop: 20,
  },
  roleSelectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 24,
    textAlign: 'center',
  },
  roleCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  roleIconContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  roleCardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  roleCardSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 20,
  },
  roleCardArrow: {
    alignItems: 'center',
    marginTop: 8,
  },
  // Login Form with Role Selected
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    alignSelf: 'flex-start',
  },
  backButtonText: {
    color: '#8B1538',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#8B1538',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'center',
    marginBottom: 24,
  },
  roleBadgeText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  inputIcon: {
    position: 'absolute',
    left: 16,
    top: 16,
    zIndex: 1,
  },
  inputWithIcon: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 48,
    fontSize: 16,
    color: '#1F2937',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  eyeIcon: {
    position: 'absolute',
    right: 16,
    top: 16,
    zIndex: 1,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 24,
    width: '90%',
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 20,
    color: '#6B7280',
    fontWeight: 'bold',
  },
  modalForm: {
    gap: 16,
  },
  eyeIcon: {
    position: 'absolute',
    right: 16,
    padding: 4,
  },
  eyeIconText: {
    fontSize: 18,
  },
  cancelButton: {
    backgroundColor: '#F3F4F6',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  cancelButtonText: {
    color: '#6B7280',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default LoginScreen;
