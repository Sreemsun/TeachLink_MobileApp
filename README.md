# TeachLink - Mobile Education AppThis is a new [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).



![TeachLink](https://img.shields.io/badge/React%20Native-0.76.5-blue)# Getting Started

![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)

![License](https://img.shields.io/badge/License-MIT-green)> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.



A comprehensive mobile application for teachers built with React Native, featuring AI-powered lesson planning, student management, and offline functionality.## Step 1: Start Metro



## 📱 FeaturesFirst, you will need to run **Metro**, the JavaScript build tool for React Native.



### Core FunctionalityTo start the Metro dev server, run the following command from the root of your React Native project:

- **Dashboard** - Quick access to all features with intuitive navigation

- **AI Lesson Notes** - Generate comprehensive lesson plans using AI with offline fallback```sh

- **AI Teaching Assistant** - Chat-based teaching help and classroom management advice# Using npm

- **Student Management** - Track student attendance, performance, and gradesnpm start

- **Resource Library** - Store and view PDFs and educational materials

- **Community Posts** - Share experiences and connect with other teachers# OR using Yarn

- **Multi-Language Translator** - Support for 12 languagesyarn start

- **User Profile** - Manage account and preferences```



### Technical Highlights## Step 2: Build and run your app

- ✅ **Offline-First Architecture** - SQLite database for full offline functionality

- ✅ **AI Integration** - Multi-provider system (Hugging Face, Together AI, offline templates)With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

- ✅ **Dark Mode** - Professional dark theme optimized for readability

- ✅ **Cross-Platform** - Built with React Native (Android & iOS ready)### Android

- ✅ **Optimized Build** - 89 MB release APK with ProGuard optimization

- ✅ **Rich Media Support** - PDF viewer, video player```sh

# Using npm

## 🛠️ Technology Stacknpm run android



### Frontend# OR using Yarn

- **React Native** 0.76.5yarn android

- **TypeScript** 5.0```

- **React Navigation** (Stack + Drawer)

- **React Native Vector Icons** (Material Community Icons)### iOS



### Backend & StorageFor iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

- **SQLite** (react-native-sqlite-storage v6.0.1)

- **AsyncStorage** for session managementThe first time you create a new project, run the Ruby bundler to install CocoaPods itself:

- 6-table database schema

```sh

### AI & APIsbundle install

- **Hugging Face API** (Llama 3.2 model)```

- **Together AI** (Mixtral model)

- **MyMemory Translation API** (12 languages)Then, and every time you update your native dependencies, run:



### Media & File Handling```sh

- react-native-pdfbundle exec pod install

- react-native-video```

- react-native-blob-util

- react-native-document-pickerFor more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).



### Build Tools```sh

- Gradle 9.0.0# Using npm

- Java 17npm run ios

- ProGuard/R8 code shrinking

# OR using Yarn

## 📦 Installationyarn ios

```

### Prerequisites

- Node.js 18+If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

- React Native development environment

- Android Studio (for Android)This is one way to run your app — you can also build it directly from Android Studio or Xcode.

- Xcode (for iOS - Mac only)

## Step 3: Modify your app

### Setup

Now that you have successfully run the app, let's make changes!

1. **Clone the repository**

```bashOpen `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

git clone https://github.com/Sreemsun/TeachLink_MobileApp.git

cd TeachLink_MobileAppWhen you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

```

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).

2. **Install dependencies**- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

```bash

npm install## Congratulations! :tada:

```

You've successfully run and modified your React Native App. :partying_face:

3. **Android Setup**

```bash### Now what?

cd android

./gradlew clean- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).

cd ..- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

```

# Troubleshooting

4. **iOS Setup** (Mac only)

```bashIf you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

cd ios

pod install# Learn More

cd ..

```To learn more about React Native, take a look at the following resources:



## 🚀 Running the App- [React Native Website](https://reactnative.dev) - learn more about React Native.

- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.

### Android- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.

```bash- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.

# Development- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.

npx react-native run-android

# Release build
cd android
./gradlew assembleRelease
```

### iOS (Mac only)
```bash
npx react-native run-ios
```

## 📚 Database Schema

The app uses SQLite with 6 tables:

1. **teachers** - Teacher accounts and authentication
2. **students** - Student records and performance tracking
3. **lesson_notes** - AI-generated and manual lesson plans
4. **resources** - PDF documents and educational materials
5. **community_posts** - Teacher community posts
6. **translations** - Translation history cache

## 🤖 AI Features

### AI Lesson Notes Generator
- **Primary**: Hugging Face (Llama 3.2)
- **Fallback**: Together AI (Mixtral)
- **Offline**: Comprehensive 10+ page templates with subject-specific adaptations
  - Math: Problem-solving, step-by-step solutions
  - Science: Experiments, labs, scientific method
  - English: Close reading, writing workshops
  - History: Primary sources, timelines, debates

### AI Teaching Assistant
- Chat-based interface
- Quick prompts for common teaching challenges:
  - Classroom management
  - Student engagement
  - Differentiation strategies
  - Difficult student behavior
  - Assessment methods
  - Time management

## 🌍 Supported Languages

Translation support for 12 languages:
- Spanish, French, German
- Chinese, Japanese, Korean
- Hindi, Arabic, Turkish
- Portuguese, Russian, Italian

## 📱 APK Information

- **Size**: 89.22 MB (optimized release build)
- **Min SDK**: Android 24 (Android 7.0)
- **Target SDK**: Latest
- **Optimization**: ProGuard enabled, resources shrunk

## 📖 Documentation

- [Database Usage Guide](DATABASE_USAGE.md)
- [How to Add PDFs](HOW_TO_ADD_PDFS.md)
- [Video Upload Guide](VIDEO_UPLOAD_GUIDE.md)
- [Dark Mode Instructions](DARK_MODE_INSTRUCTIONS.md)
- [Build Standalone APK](BUILD_STANDALONE.md)
- [Database Schema](DATABASE.md)

## 🔧 Configuration

### AI API Keys (Optional)
To use live AI features, add your API keys to the respective screen files:
- Hugging Face: `src/screens/AILessonNotesScreen.js`
- Together AI: `src/screens/AILessonNotesScreen.js`

**Note**: The app works fully offline without API keys using comprehensive fallback templates.

## 🏗️ Project Structure

```
TeachLink/
├── src/
│   ├── screens/          # All app screens
│   │   ├── DashboardScreen.js
│   │   ├── AILessonNotesScreen.js
│   │   ├── AITeachingAssistantScreen.js
│   │   ├── StudentsScreen.js
│   │   ├── ResourcesScreen.js
│   │   ├── CommunityScreen.js
│   │   ├── TranslatorScreen.js
│   │   └── ProfileScreen.js
│   ├── navigation/       # Navigation setup
│   ├── database/         # SQLite database layer
│   ├── components/       # Reusable components
│   └── assets/          # Images, videos, PDFs
├── android/             # Android native code
├── ios/                 # iOS native code
└── documentation files
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Sreemsun**
- GitHub: [@Sreemsun](https://github.com/Sreemsun)
- Repository: [TeachLink_MobileApp](https://github.com/Sreemsun/TeachLink_MobileApp)

## 🙏 Acknowledgments

- React Native community
- Hugging Face for AI models
- MyMemory Translation API
- All open-source contributors

## 📞 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Built with ❤️ for teachers everywhere**
