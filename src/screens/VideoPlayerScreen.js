import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  Alert,
} from 'react-native';
import Video from 'react-native-video';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const {width, height} = Dimensions.get('window');

const VideoPlayerScreen = ({route, navigation}) => {
  const {resource} = route.params;
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);

  const handleProgress = (data) => {
    setCurrentTime(data.currentTime);
  };

  const handleLoad = (data) => {
    setDuration(data.duration);
  };

  const handleError = (error) => {
    console.error('Video Error:', error);
    Alert.alert(
      'Video Error',
      'Could not load the video file. Make sure the video file exists in the assets folder.',
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const togglePlayPause = () => {
    setPaused(!paused);
  };

  const toggleControls = () => {
    setShowControls(!showControls);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.title} numberOfLines={1}>
          {resource.title}
        </Text>
      </View>

      {/* Video Player */}
      <TouchableOpacity 
        style={styles.videoContainer}
        activeOpacity={1}
        onPress={toggleControls}>
        <Video
          ref={videoRef}
          source={{uri: `asset:/${resource.file_path}`}}
          style={styles.video}
          paused={paused}
          resizeMode="contain"
          onProgress={handleProgress}
          onLoad={handleLoad}
          onError={handleError}
          repeat={false}
        />

        {/* Play/Pause Overlay */}
        {showControls && (
          <View style={styles.controlsOverlay}>
            <TouchableOpacity 
              style={styles.playPauseButton}
              onPress={togglePlayPause}>
              <Icon 
                name={paused ? 'play' : 'pause'} 
                size={64} 
                color="#FFF" 
              />
            </TouchableOpacity>
          </View>
        )}

        {/* Progress Bar */}
        {showControls && (
          <View style={styles.progressContainer}>
            <Text style={styles.timeText}>{formatTime(currentTime)}</Text>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill,
                  {width: `${(currentTime / duration) * 100}%`}
                ]} 
              />
            </View>
            <Text style={styles.timeText}>{formatTime(duration)}</Text>
          </View>
        )}
      </TouchableOpacity>

      {/* Video Info */}
      <View style={styles.infoContainer}>
        <View style={styles.infoRow}>
          <Icon name="information" size={20} color="#8B1538" />
          <Text style={styles.infoLabel}>Type:</Text>
          <Text style={styles.infoValue}>{resource.type}</Text>
        </View>
        <View style={styles.infoRow}>
          <Icon name="file-document" size={20} color="#8B1538" />
          <Text style={styles.infoLabel}>Size:</Text>
          <Text style={styles.infoValue}>{resource.size}</Text>
        </View>
        <View style={styles.infoRow}>
          <Icon name="download" size={20} color="#8B1538" />
          <Text style={styles.infoLabel}>Downloads:</Text>
          <Text style={styles.infoValue}>{resource.downloads || 0}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#1F2937',
  },
  backButton: {
    marginRight: 16,
    padding: 8,
  },
  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
  },
  videoContainer: {
    width: width,
    height: width * (9/16), // 16:9 aspect ratio
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  controlsOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  playPauseButton: {
    padding: 20,
  },
  progressContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 2,
    marginHorizontal: 12,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#8B1538',
  },
  timeText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '500',
  },
  infoContainer: {
    flex: 1,
    padding: 20,
    backgroundColor: '#1F2937',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
  },
  infoLabel: {
    fontSize: 16,
    color: '#D1D5DB',
    marginLeft: 12,
    marginRight: 8,
  },
  infoValue: {
    fontSize: 16,
    color: '#FFF',
    fontWeight: '600',
  },
});

export default VideoPlayerScreen;
