// Update instructions for remaining screens:
// 1. Import useTheme hook at the top
// 2. Get theme from useTheme()
// 3. Convert styles to createStyles function accepting theme
// 4. Replace hardcoded colors with theme.colors
// 5. Update StatusBar barStyle based on isDarkMode

/* Example pattern for each screen:

import {useTheme} from '../context/ThemeContext';

const ScreenName = ({navigation}) => {
  const {theme, isDarkMode} = useTheme();
  const styles = createStyles(theme);
  
  return (
    <View style={styles.container}>
      <StatusBar 
        barStyle={isDarkMode ? "light-content" : "dark-content"} 
        backgroundColor={theme.colors.background} 
      />
      ...
    </View>
  );
};

const createStyles = (theme) => StyleSheet.create({
  container: {
    backgroundColor: theme.colors.background,
  },
  card: {
    backgroundColor: theme.colors.card,
  },
  text: {
    color: theme.colors.text,
  },
  secondaryText: {
    color: theme.colors.textSecondary,
  },
  // etc...
});
*/

// Screens to update:
// - LoginScreen.js
// - DashboardScreen.js
// - AILessonNotesScreen.js
// - TranslatorScreen.js
// - ResourcesScreen.js
// - CommunityScreen.js
// - StudentsScreen.js
// - AppNavigator.js
