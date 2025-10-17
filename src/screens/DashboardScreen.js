import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Logo from '../components/Logo';
import {useTheme} from '../context/ThemeContext';

const DashboardScreen = ({navigation}) => {
  const {theme, isDarkMode} = useTheme();
  const [userName, setUserName] = useState('Teacher');
  const [userInitials, setUserInitials] = useState('T');

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const name = await AsyncStorage.getItem('teacherName');
      if (name) {
        setUserName(name);
        // Generate initials from name
        const nameParts = name.trim().split(' ');
        const initials = nameParts
          .map(part => part.charAt(0).toUpperCase())
          .slice(0, 2)
          .join('');
        setUserInitials(initials);
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };
  
  const stats = [
    {
      id: 1,
      title: 'Lesson Notes Created',
      value: '24',
      color: '#8B1538',
      icon: 'file-document-multiple',
    },
    {
      id: 2,
      title: 'Offline Resources',
      value: '18',
      color: '#A01B44',
      icon: 'download',
    },
    {
      id: 3,
      title: 'Community Posts',
      value: '7',
      color: '#6B0F26',
      icon: 'forum',
    },
  ];

  const topTeachers = [
    {id: 1, name: 'Ms. Emily Chen', subject: 'English', passRate: 95, color: '#8B1538', initials: 'MEC'},
    {id: 2, name: 'Dr. Sarah Mitchell', subject: 'Mathematics', passRate: 92, color: '#A01B44', initials: 'DSM'},
    {id: 3, name: 'Mr. Rajesh Kumar', subject: 'Science', passRate: 89, color: '#6B0F26', initials: 'MRK'},
  ];

  const quickAccessItems = [
    {id: 1, title: 'AI Lesson Notes', icon: 'file-document-edit', color: '#8B1538', screen: 'AILessonNotes'},
    {id: 2, title: 'AI Assistant', icon: 'robot', color: '#C71585', screen: 'AITeachingAssistant'},
    {id: 3, title: 'Offline Resources', icon: 'folder-download', color: '#A01B44', screen: 'Resources'},
    {id: 4, title: 'Community Board', icon: 'account-group', color: '#6B0F26', screen: 'Community'},
    {id: 5, title: 'Translator', icon: 'translate', color: '#8B1538', screen: 'Translator'},
    {id: 6, title: 'Students', icon: 'school', color: '#A01B44', screen: 'Students'},
  ];

  const styles = createStyles(theme);

  return (
    <View style={styles.container}>
      <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} backgroundColor={theme.colors.background} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Logo size={50} />
            <View style={styles.headerTextContainer}>
              <View style={styles.headerBadge}>
                <Text style={styles.headerBadgeText}>Teacher Dashboard</Text>
              </View>
              <Text style={styles.headerTitle}>Hello, {userName}!</Text>
              <Text style={styles.headerSubtitle}>Welcome back to your teaching dashboard</Text>
            </View>
          </View>
          <View style={styles.profileCircle}>
            <Text style={styles.profileText}>{userInitials}</Text>
          </View>
        </View>

        {/* Quick Access */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Access</Text>
          <View style={styles.quickAccessGrid}>
            {quickAccessItems.map(item => (
              <TouchableOpacity
                key={item.id}
                style={styles.quickAccessItem}
                onPress={() => navigation.navigate(item.screen)}>
                <View style={[styles.quickAccessIcon, {backgroundColor: item.color}]}>
                  <Text style={styles.quickAccessIconText}>{item.title.charAt(0)}</Text>
                </View>
                <Text style={styles.quickAccessText}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Statistics Cards */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Statistics</Text>
          <View style={styles.statsGrid}>
            {stats.map(stat => (
              <View
                key={stat.id}
                style={[styles.statCard, {backgroundColor: stat.color}]}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.title}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Performance Scoreboard */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Performance Scoreboard</Text>
          <Text style={styles.sectionSubtitle}>Student pass rates across different subjects</Text>
          
          <View style={styles.performanceCard}>
            {/* Current User */}
            <View style={styles.performanceRow}>
              <View style={styles.performanceLeft}>
                <View style={[styles.teacherAvatar, {backgroundColor: theme.colors.primary}]}>
                  <Text style={styles.teacherInitials}>MJ</Text>
                </View>
                <View style={styles.teacherInfo}>
                  <View style={styles.teacherNameRow}>
                    <Text style={styles.teacherName}>Ms. Johnson</Text>
                    <View style={styles.youBadge}>
                      <Text style={styles.youBadgeText}>You</Text>
                    </View>
                  </View>
                  <Text style={styles.teacherSubject}>Literature</Text>
                </View>
              </View>
              <Text style={styles.passRate}>87%</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, {width: '87%', backgroundColor: theme.colors.primary}]} />
            </View>
            <Text style={styles.passRateLabel}>Pass Rate</Text>

            {/* Top 5 Teachers */}
            <Text style={styles.topTeachersTitle}>Top 5 Teachers</Text>

            {topTeachers.map((teacher, index) => (
              <View key={teacher.id}>
                <View style={styles.performanceRow}>
                  <View style={styles.performanceLeft}>
                    <View style={[styles.teacherAvatar, {backgroundColor: teacher.color}]}>
                      <Text style={styles.teacherInitials}>{teacher.initials}</Text>
                    </View>
                    <View style={styles.teacherInfo}>
                      <Text style={styles.teacherName}>{teacher.name}</Text>
                      <Text style={styles.teacherSubject}>{teacher.subject}</Text>
                    </View>
                  </View>
                  <Text style={[styles.passRate, {color: theme.colors.primary}]}>{teacher.passRate}%</Text>
                </View>
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, {width: `${teacher.passRate}%`, backgroundColor: theme.colors.primary}]} />
                </View>
                <Text style={styles.passRateLabel}>Pass Rate</Text>
              </View>
            ))}
          </View>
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
  header: {
    padding: 20,
    paddingTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  headerBadge: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  headerBadgeText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  profileCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    marginBottom: 16,
  },
  quickAccessGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  quickAccessItem: {
    alignItems: 'center',
    width: '18%',
    marginBottom: 16,
  },
  quickAccessIcon: {
    width: 60,
    height: 60,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  quickAccessIconText: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  quickAccessText: {
    fontSize: 11,
    color: theme.colors.text,
    textAlign: 'center',
  },
  statsGrid: {
    marginTop: 12,
  },
  statCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    position: 'relative',
    overflow: 'hidden',
  },
  statIconTop: {
    marginBottom: 12,
  },
  statLabel: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '500',
    opacity: 0.9,
  },
  statValue: {
    color: '#FFF',
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  performanceCard: {
    backgroundColor: theme.colors.card,
    borderRadius: 16,
    padding: 20,
    marginTop: 12,
  },
  performanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  performanceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  teacherAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  teacherInitials: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  teacherInfo: {
    flex: 1,
  },
  teacherNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  teacherName: {
    fontSize: 15,
    fontWeight: '600',
    color: theme.colors.text,
    marginRight: 8,
  },
  youBadge: {
    backgroundColor: theme.colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  youBadgeText: {
    color: theme.colors.primary,
    fontSize: 10,
    fontWeight: '600',
  },
  teacherSubject: {
    fontSize: 13,
    color: theme.colors.textSecondary,
  },
  passRate: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  progressBar: {
    height: 8,
    backgroundColor: theme.colors.border,
    borderRadius: 4,
    marginBottom: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  passRateLabel: {
    fontSize: 11,
    color: theme.colors.textTertiary,
    marginBottom: 20,
  },
  topTeachersTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.textSecondary,
    marginBottom: 16,
    marginTop: 8,
  },
});

export default DashboardScreen;
