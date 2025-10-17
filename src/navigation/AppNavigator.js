import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {createStackNavigator} from '@react-navigation/stack';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import Logo from '../components/Logo';
import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';
import AILessonNotesScreen from '../screens/AILessonNotesScreen';
import AITeachingAssistantScreen from '../screens/AITeachingAssistantScreen';
import TranslatorScreen from '../screens/TranslatorScreen';
import ResourcesScreen from '../screens/ResourcesScreen';
import CommunityScreen from '../screens/CommunityScreen';
import StudentsScreen from '../screens/StudentsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import VideoPlayerScreen from '../screens/VideoPlayerScreen';
import PDFViewerScreen from '../screens/PDFViewerScreen';
import NoteViewerScreen from '../screens/NoteViewerScreen';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

function CustomDrawerContent(props) {
  const handleLogout = () => {
    // Navigate back to login screen
    props.navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  return (
    <View style={styles.drawerContainer}>
      <View style={styles.drawerHeader}>
        <View style={styles.logoContainer}>
          <Logo size={80} />
        </View>
        <Text style={styles.drawerTitle}>TeachLink</Text>
        <Text style={styles.drawerSubtitle}>Education Management</Text>
      </View>
      
      <DrawerContentScrollView {...props} showsVerticalScrollIndicator={false}>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      <View style={styles.drawerFooter}>
        <TouchableOpacity style={styles.footerItem}>
          <Text style={styles.footerText}>Help & Support</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.footerItem} onPress={handleLogout}>
          <Text style={[styles.footerText, {color: '#EF4444'}]}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function MainDrawer() {
  return (
    <Drawer.Navigator
      drawerContent={props => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerStyle: {
          backgroundColor: '#F9FAFB',
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: '#E5E7EB',
        },
        headerTintColor: '#8B1538',
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 18,
        },
        drawerActiveTintColor: '#FFF',
        drawerInactiveTintColor: '#6B7280',
        drawerActiveBackgroundColor: '#8B1538',
        drawerInactiveBackgroundColor: 'transparent',
        drawerStyle: {
          backgroundColor: '#F9FAFB',
          width: 280,
        },
        drawerLabelStyle: {
          fontSize: 14,
          fontWeight: '500',
          marginLeft: -16,
        },
        drawerItemStyle: {
          borderRadius: 12,
          marginHorizontal: 12,
          marginVertical: 4,
        },
      }}>
      <Drawer.Screen
        name="Dashboard"
        component={DashboardScreen}
      />
      <Drawer.Screen
        name="AILessonNotes"
        component={AILessonNotesScreen}
        options={{
          title: 'AI Lesson Notes',
        }}
      />
      <Drawer.Screen
        name="AITeachingAssistant"
        component={AITeachingAssistantScreen}
        options={{
          title: 'AI Teaching Assistant',
        }}
      />
      <Drawer.Screen
        name="Translator"
        component={TranslatorScreen}
      />
      <Drawer.Screen
        name="Resources"
        component={ResourcesScreen}
      />
      <Drawer.Screen
        name="Community"
        component={CommunityScreen}
      />
      <Drawer.Screen
        name="Students"
        component={StudentsScreen}
      />
      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
      />
    </Drawer.Navigator>
  );
}

const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Main" component={MainDrawer} />
      <Stack.Screen name="VideoPlayer" component={VideoPlayerScreen} />
      <Stack.Screen name="PDFViewer" component={PDFViewerScreen} />
      <Stack.Screen name="NoteViewer" component={NoteViewerScreen} />
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  drawerHeader: {
    backgroundColor: '#8B1538',
    padding: 24,
    paddingTop: 48,
    paddingBottom: 24,
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: 16,
  },
  drawerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 4,
  },
  drawerSubtitle: {
    fontSize: 13,
    color: '#E0E7FF',
  },
  drawerFooter: {
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    padding: 16,
    paddingBottom: 24,
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  footerText: {
    fontSize: 15,
    color: '#6B7280',
    fontWeight: '600',
  },
});

export default AppNavigator;
