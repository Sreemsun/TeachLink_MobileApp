import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const NoteViewerScreen = ({route, navigation}) => {
  const {note} = route.params;

  const getSubjectColor = (subj) => {
    const colors = {
      'Mathematics': '#8B5CF6',
      'Science': '#3B82F6',
      'English': '#F59E0B',
      'History': '#EF4444',
      'Geography': '#10B981',
    };
    return colors[subj] || '#8B1538';
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#8B1538" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Lesson Note</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Note Header */}
      <View style={styles.noteHeader}>
        <View style={[styles.subjectBadge, {backgroundColor: getSubjectColor(note.subject)}]}>
          <Text style={styles.subjectText}>{note.subject}</Text>
        </View>
        <Text style={styles.grade}>{note.grade}</Text>
      </View>

      {/* Note Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>{note.title}</Text>
        <Text style={styles.date}>
          Created on {new Date(note.created_at).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </Text>
        
        <View style={styles.divider} />
        
        <Text style={styles.noteContent}>{note.content}</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#8B1538',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
  },
  placeholder: {
    width: 40,
  },
  noteHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  subjectBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
  },
  subjectText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  grade: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  date: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 16,
  },
  noteContent: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 26,
  },
});

export default NoteViewerScreen;
