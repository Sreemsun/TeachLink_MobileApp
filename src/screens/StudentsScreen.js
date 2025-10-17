import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { studentDB } from '../database/database';

const StudentsScreen = () => {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadStudents = async () => {
    try {
      const teacherId = await AsyncStorage.getItem('teacherId');
      if (teacherId) {
        const data = await studentDB.getAll(parseInt(teacherId));
        setStudents(data);
      }
    } catch (error) {
      console.error('Error loading students:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadStudents();
    setRefreshing(false);
  };

  const getPerformanceColor = (performance) => {
    switch (performance?.toLowerCase()) {
      case 'excellent': return '#10B981';
      case 'good': return '#3B82F6';
      case 'average': return '#F59E0B';
      default: return '#6B7280';
    }
  };

  const stats = [
    {id: 1, label: 'Total Students', value: students.length.toString(), icon: 'account-group', color: '#8B1538'},
    {id: 2, label: 'Avg Attendance', value: students.length > 0 ? Math.round(students.reduce((sum, s) => sum + (s.attendance || 0), 0) / students.length) + '%' : '0%', icon: 'chart-line', color: '#10B981'},
    {id: 3, label: 'Excellent', value: students.filter(s => s.performance === 'Excellent').length.toString(), icon: 'trophy', color: '#F59E0B'},
  ];

  if (isLoading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#8B1538" />
        <Text style={styles.loadingText}>Loading students...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />
      <ScrollView 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#8B1538']} />
        }>
        <View style={styles.content}>
          <Text style={styles.title}>Students</Text>
          <Text style={styles.subtitle}>
            Manage and track student performance
          </Text>

          {/* Stats Cards */}
          <View style={styles.statsGrid}>
            {stats.map(stat => (
              <View key={stat.id} style={styles.statCard}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>

          {/* Students List */}
          <View style={styles.header}>
            <Text style={styles.sectionTitle}>All Students</Text>
          </View>

          {students.map(student => (
            <TouchableOpacity key={student.id} style={styles.studentCard}>
              <View style={[styles.studentAvatar, {backgroundColor: getPerformanceColor(student.performance)}]}>
                <Text style={styles.studentInitial}>{student.name[0]}</Text>
              </View>
              <View style={styles.studentInfo}>
                <Text style={styles.studentName}>{student.name}</Text>
                <Text style={styles.studentGrade}>{student.grade}</Text>
                <View style={styles.studentMeta}>
                  <View style={styles.metaItem}>
                    <Icon name="calendar-check" size={14} color="#6B7280" />
                    <Text style={styles.metaText}>{student.attendance}%</Text>
                  </View>
                  <View style={[styles.performanceBadge, {
                    backgroundColor: student.performance === 'Excellent' ? '#D1FAE5' : 
                                   student.performance === 'Good' ? '#DBEAFE' : '#FEF3C7'
                  }]}>
                    <Text style={[styles.performanceText, {
                      color: student.performance === 'Excellent' ? '#10B981' : 
                            student.performance === 'Good' ? '#3B82F6' : '#F59E0B'
                    }]}>{student.performance}</Text>
                  </View>
                </View>
              </View>
              <Icon name="chevron-right" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8B1538',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 24,
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#8B1538',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    width: '31%',
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 4,
    textAlign: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  studentCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  studentAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  studentInitial: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  studentInfo: {
    flex: 1,
  },
  studentName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  studentGrade: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 6,
  },
  studentMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  metaText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
  performanceBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  performanceText: {
    fontSize: 11,
    fontWeight: '600',
  },
});

export default StudentsScreen;
