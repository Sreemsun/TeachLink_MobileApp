# How to Build Standalone APK (Works Without Laptop)

## Steps to build a release APK that works completely offline:

### 1. Generate a Signing Key (One-time setup)
```powershell
cd C:\Sreemsun\appp\TeachLink\android\app
keytool -genkeypair -v -storetype PKCS12 -keystore teachlink-release-key.keystore -alias teachlink-key-alias -keyalg RSA -keysize 2048 -validity 10000
```
**Remember the password you set!**

### 2. Configure Gradle (One-time setup)
Add to `android/gradle.properties`:
```
MYAPP_RELEASE_STORE_FILE=teachlink-release-key.keystore
MYAPP_RELEASE_KEY_ALIAS=teachlink-key-alias
MYAPP_RELEASE_STORE_PASSWORD=YOUR_PASSWORD_HERE
MYAPP_RELEASE_KEY_PASSWORD=YOUR_PASSWORD_HERE
```

### 3. Build Release APK
```powershell
cd C:\Sreemsun\appp\TeachLink
$env:JAVA_HOME = "C:\Program Files\Microsoft\jdk-17.0.16.8-hotspot"
.\android\gradlew.bat -p android assembleRelease
```

### 4. Install on Phone
```powershell
C:\platform-tools\adb.exe install android\app\build\outputs\apk\release\app-release.apk
```

## Result:
✅ App works completely offline
✅ No laptop connection needed
✅ No Metro bundler required
✅ Faster performance
✅ Use anywhere, anytime!
