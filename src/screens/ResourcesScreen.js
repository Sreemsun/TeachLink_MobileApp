import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
  RefreshControl,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {resourceDB} from '../database/database';

const ResourcesScreen = ({navigation}) => {
  const [resources, setResources] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadResources();
  }, []);

  const loadResources = async () => {
    try {
      const allResources = await resourceDB.getAllResources();
      setResources(allResources);
    } catch (error) {
      console.error('Error loading resources:', error);
      Alert.alert('Error', 'Failed to load resources');
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadResources();
    setRefreshing(false);
  };

  const getFileColor = (type) => {
    switch (type) {
      case 'VIDEO': return '#3B82F6';
      case 'PDF': return '#8B5CF6';
      case 'IMAGE': return '#10B981';
      default: return '#F59E0B';
    }
  };

  const handleView = (resource) => {
    if (resource.type === 'VIDEO') {
      // Navigate to video player
      navigation.navigate('VideoPlayer', {resource});
    } else if (resource.type === 'PDF') {
      // Navigate to PDF viewer
      navigation.navigate('PDFViewer', {resource});
    } else if (resource.type === 'IMAGE') {
      // For images, show alert for now
      Alert.alert(
        resource.title,
        `Type: ${resource.type}\nSize: ${resource.size}\n\nImage viewer coming soon!`,
        [{ text: 'OK' }]
      );
    } else {
      // For other file types
      Alert.alert(
        resource.title,
        `Type: ${resource.type}\nSize: ${resource.size}\n\nThis file type is not yet supported.`,
        [{ text: 'OK' }]
      );
    }
  };

  const handleDownload = async (id) => {
    try {
      await resourceDB.incrementDownloads(id);
      await loadResources();
      Alert.alert('Downloaded', 'Resource is now available offline!');
    } catch (error) {
      console.error('Error downloading:', error);
    }
  };

  const categories = [
    {id: 1, name: 'Worksheets', icon: 'file-document', count: 24},
    {id: 2, name: 'Videos', icon: 'video', count: 18},
    {id: 3, name: 'Presentations', icon: 'presentation', count: 12},
    {id: 4, name: 'Images', icon: 'image', count: 35},
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />
      <ScrollView 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#8B1538']} />
        }>
        <View style={styles.content}>
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Video Resources</Text>
              <Text style={styles.subtitle}>
                Pre-loaded educational videos and materials
              </Text>
            </View>
            <Icon name="video-box" size={40} color="#8B1538" />
          </View>

          {/* Resources List */}
          <Text style={styles.sectionTitle}>
            Available Resources ({resources.length})
          </Text>
          
          {resources.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Icon name="folder-open" size={64} color="#D1D5DB" />
              <Text style={styles.emptyText}>Loading resources...</Text>
              <Text style={styles.emptySubtext}>
                Pull down to refresh
              </Text>
            </View>
          ) : (
            resources.map(resource => (
              <TouchableOpacity 
                key={resource.id} 
                style={styles.resourceCard}
                onPress={() => handleView(resource)}>
                <View style={[
                  styles.resourceIcon, 
                  {backgroundColor: getFileColor(resource.type)}
                ]}>
                  <Icon 
                    name={
                      resource.type === 'VIDEO' ? 'video' :
                      resource.type === 'PDF' ? 'file-pdf-box' :
                      resource.type === 'IMAGE' ? 'image' : 'file'
                    } 
                    size={24} 
                    color="#FFF" 
                  />
                </View>
                <View style={styles.resourceInfo}>
                  <Text style={styles.resourceTitle}>{resource.title}</Text>
                  <View style={styles.resourceMeta}>
                    <View style={[styles.typeBadge, {backgroundColor: getFileColor(resource.type)}]}>
                      <Text style={styles.typeBadgeText}>{resource.type}</Text>
                    </View>
                    <Text style={styles.resourceSize}>{resource.size}</Text>
                    <Text style={styles.resourceDownloads}>
                      {resource.downloads} downloads
                    </Text>
                  </View>
                </View>
                <TouchableOpacity 
                  style={styles.downloadButton}
                  onPress={() => handleDownload(resource.id)}>
                  <Icon name="download" size={20} color="#8B1538" />
                </TouchableOpacity>
              </TouchableOpacity>
            ))
          )}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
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
    marginBottom: 8,
  },
  uploadButton: {
    backgroundColor: '#8B1538',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  uploadButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6B7280',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 8,
  },
  resourceCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  resourceIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  resourceIconText: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  resourceInfo: {
    flex: 1,
  },
  resourceTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  resourceMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  typeBadgeText: {
    fontSize: 10,
    color: '#FFF',
    fontWeight: '600',
  },
  resourceSize: {
    fontSize: 12,
    color: '#6B7280',
  },
  resourceDownloads: {
    fontSize: 12,
    color: '#6B7280',
  },
  downloadButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ResourcesScreen;
