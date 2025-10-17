import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const TranslatorScreen = () => {
  const [sourceText, setSourceText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('hi');
  const [isTranslating, setIsTranslating] = useState(false);

  const languages = [
    {id: 1, name: 'Hindi', code: 'hi'},
    {id: 2, name: 'Tamil', code: 'ta'},
    {id: 3, name: 'Telugu', code: 'te'},
    {id: 4, name: 'Bengali', code: 'bn'},
    {id: 5, name: 'Marathi', code: 'mr'},
    {id: 6, name: 'Gujarati', code: 'gu'},
    {id: 7, name: 'Kannada', code: 'kn'},
    {id: 8, name: 'Malayalam', code: 'ml'},
    {id: 9, name: 'Punjabi', code: 'pa'},
    {id: 10, name: 'Spanish', code: 'es'},
    {id: 11, name: 'French', code: 'fr'},
    {id: 12, name: 'German', code: 'de'},
  ];

  const translateText = async () => {
    if (!sourceText.trim()) {
      Alert.alert('Error', 'Please enter text to translate');
      return;
    }

    setIsTranslating(true);
    
    try {
      // Using MyMemory Translation API (free, no API key required)
      const response = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(sourceText)}&langpair=en|${selectedLanguage}`
      );
      
      const data = await response.json();
      
      if (data.responseStatus === 200 && data.responseData) {
        setTranslatedText(data.responseData.translatedText);
      } else {
        Alert.alert('Error', 'Translation failed. Please try again.');
      }
    } catch (error) {
      console.error('Translation error:', error);
      Alert.alert('Error', 'Could not connect to translation service. Please check your internet connection.');
    } finally {
      setIsTranslating(false);
    }
  };

  const clearText = () => {
    setSourceText('');
    setTranslatedText('');
  };

  const swapTexts = () => {
    const temp = sourceText;
    setSourceText(translatedText);
    setTranslatedText(temp);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>Language Translator</Text>
          <Text style={styles.subtitle}>
            Translate teaching materials to regional languages
          </Text>

          {/* Language Selection */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Select Target Language</Text>
            <View style={styles.languageGrid}>
              {languages.map(lang => (
                <TouchableOpacity 
                  key={lang.id} 
                  style={[
                    styles.languageChip,
                    selectedLanguage === lang.code && styles.selectedLanguageChip
                  ]}
                  onPress={() => setSelectedLanguage(lang.code)}>
                  <Icon 
                    name="translate" 
                    size={16} 
                    color={selectedLanguage === lang.code ? '#FFF' : '#8B1538'} 
                  />
                  <Text style={[
                    styles.languageText,
                    selectedLanguage === lang.code && styles.selectedLanguageText
                  ]}>
                    {lang.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Source Text */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>English Text</Text>
              <TouchableOpacity onPress={clearText} style={styles.clearButton}>
                <Icon name="close-circle" size={20} color="#6B7280" />
              </TouchableOpacity>
            </View>
            <TextInput
              style={styles.textArea}
              placeholder="Enter text to translate..."
              value={sourceText}
              onChangeText={setSourceText}
              multiline
              numberOfLines={6}
              textAlignVertical="top"
              placeholderTextColor="#9CA3AF"
            />
            <Text style={styles.charCount}>{sourceText.length} characters</Text>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity 
              style={styles.swapButton}
              onPress={swapTexts}
              disabled={!translatedText}>
              <Icon name="swap-vertical" size={24} color="#8B1538" />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.translateButton, isTranslating && styles.translateButtonDisabled]}
              onPress={translateText}
              disabled={isTranslating}>
              {isTranslating ? (
                <ActivityIndicator color="#FFF" size="small" />
              ) : (
                <>
                  <Icon name="translate" size={20} color="#FFF" />
                  <Text style={styles.translateButtonText}>Translate</Text>
                </>
              )}
            </TouchableOpacity>
          </View>

          {/* Translated Text */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              Translated Text ({languages.find(l => l.code === selectedLanguage)?.name})
            </Text>
            <View style={styles.translatedBox}>
              <Text style={styles.translatedText}>
                {translatedText || 'Translation will appear here...'}
              </Text>
            </View>
          </View>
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
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  clearButton: {
    padding: 4,
  },
  languageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  languageChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedLanguageChip: {
    backgroundColor: '#8B1538',
    borderColor: '#8B1538',
  },
  languageText: {
    color: '#8B1538',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 6,
  },
  selectedLanguageText: {
    color: '#FFF',
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: '#111827',
    minHeight: 140,
    marginTop: 8,
  },
  charCount: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 8,
    textAlign: 'right',
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    gap: 12,
  },
  swapButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  translateButton: {
    flex: 1,
    backgroundColor: '#8B1538',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  translateButtonDisabled: {
    opacity: 0.6,
  },
  translateButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  translatedBox: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 14,
    minHeight: 140,
  },
  translatedText: {
    fontSize: 15,
    color: '#374151',
    lineHeight: 22,
  },
});

export default TranslatorScreen;
