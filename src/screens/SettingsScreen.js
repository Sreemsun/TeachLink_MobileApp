import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../context/ThemeContext';

const SettingsScreen = ({ navigation }) => {
  const {theme, isDarkMode, setIsDarkMode} = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [offlineMode, setOfflineMode] = useState(true);

  const handleDarkModeToggle = (value) => {
    setIsDarkMode(value);
  };

  const handleLogout = () => {
    // Navigate back to login screen
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  const settingsSections = [
    {
      title: 'Account',
      items: [
        {id: 1, icon: 'account-circle', label: 'Profile Settings', hasArrow: true},
        {id: 2, icon: 'shield-check', label: 'Privacy & Security', hasArrow: true},
        {id: 3, icon: 'bell', label: 'Notifications', hasSwitch: true, value: notifications, onToggle: setNotifications},
      ],
    },
    {
      title: 'Preferences',
      items: [
        {id: 4, icon: 'translate', label: 'Language', subtitle: 'English', hasArrow: true},
        {id: 5, icon: 'theme-light-dark', label: 'Dark Mode', hasSwitch: true, value: isDarkMode, onToggle: handleDarkModeToggle},
        {id: 6, icon: 'wifi-off', label: 'Offline Mode', hasSwitch: true, value: offlineMode, onToggle: setOfflineMode},
      ],
    },
    {
      title: 'Support',
      items: [
        {id: 7, icon: 'help-circle', label: 'Help & Support', hasArrow: true},
        {id: 8, icon: 'information', label: 'About', hasArrow: true},
        {id: 9, icon: 'file-document', label: 'Terms & Conditions', hasArrow: true},
      ],
    },
  ];

  const styles = createStyles(theme);

  return (
    <View style={styles.container}>
      <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} backgroundColor={theme.colors.background} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>
            Manage your account and preferences
          </Text>

          {/* Profile Card */}
          <View style={styles.profileCard}>
            <View style={styles.profileAvatar}>
              <Text style={styles.profileText}>MJ</Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>Ms. Johnson</Text>
              <Text style={styles.profileEmail}>johnson@school.edu</Text>
            </View>
            <TouchableOpacity style={styles.editButton}>
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>
          </View>

          {/* Settings Sections */}
          {settingsSections.map((section, index) => (
            <View key={index}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <View style={styles.settingsCard}>
                {section.items.map((item, itemIndex) => (
                  <View key={item.id}>
                    <TouchableOpacity 
                      style={styles.settingItem}
                      disabled={item.hasSwitch}>
                      <View style={styles.settingInfo}>
                        <Text style={styles.settingLabel}>{item.label}</Text>
                        {item.subtitle && (
                          <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
                        )}
                      </View>
                      {item.hasSwitch && (
                        <Switch
                          value={item.value}
                          onValueChange={item.onToggle}
                          trackColor={{false: theme.colors.border, true: '#A5B4FC'}}
                          thumbColor={item.value ? theme.colors.primary : theme.colors.surface}
                        />
                      )}
                    </TouchableOpacity>
                    {itemIndex < section.items.length - 1 && (
                      <View style={styles.divider} />
                    )}
                  </View>
                ))}
              </View>
            </View>
          ))}

          {/* Logout Button */}
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>

          <Text style={styles.version}>Version 1.0.0</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const createStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginBottom: 24,
  },
  profileCard: {
    backgroundColor: theme.colors.card,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  profileAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  profileText: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  editButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editButtonText: {
    color: theme.colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 12,
    marginTop: 8,
  },
  settingsCard: {
    backgroundColor: theme.colors.card,
    borderRadius: 16,
    padding: 4,
    marginBottom: 20,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  settingInfo: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: theme.colors.text,
  },
  settingSubtitle: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.divider,
    marginLeft: 54,
  },
  logoutButton: {
    backgroundColor: theme.colors.card,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FEE2E2',
  },
  logoutText: {
    color: '#EF4444',
    fontSize: 16,
    fontWeight: '600',
  },
  version: {
    textAlign: 'center',
    color: theme.colors.textTertiary,
    fontSize: 12,
    marginTop: 24,
    marginBottom: 20,
  },
});

export default SettingsScreen;
