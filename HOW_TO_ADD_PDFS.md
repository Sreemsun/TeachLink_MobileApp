# How to Add PDFs to TeachLink App

## Quick Steps

### 1. Place Your PDF File
Copy your PDF files to this folder:
```
C:\Sreemsun\appp\TeachLink\android\app\src\main\assets\documents\
```

### 2. Add Database Entry
Open: `C:\Sreemsun\appp\TeachLink\src\database\database.js`

Find the `resources` array (around line 180) and add your PDF:

```javascript
['Your PDF Title', 'PDF', 'documents/YourFileName.pdf', 'File Size', teacherId],
```

**Example:**
If you add `science_notes.pdf` (2.1 MB):
```javascript
['Science Notes', 'PDF', 'documents/science_notes.pdf', '2.1 MB', teacherId],
```

### 3. Rebuild the App
Run these commands in PowerShell:

```powershell
# 1. Create bundle
cd C:\Sreemsun\appp\TeachLink
npx react-native bundle --platform android --dev false --entry-file index.js --bundle-output android/app/src/main/assets/index.android.bundle --assets-dest android/app/src/main/res

# 2. Build APK
cd android
$env:JAVA_HOME="C:\Program Files\Microsoft\jdk-17.0.16.8-hotspot"
.\gradlew.bat assembleDebug

# 3. Uninstall old app
C:\platform-tools\adb.exe uninstall com.teachlink

# 4. Install new app
cd C:\Sreemsun\appp\TeachLink\android\app\build\outputs\apk\debug
C:\platform-tools\adb.exe install app-debug.apk
```

### 4. View Your PDF
1. Open TeachLink app
2. Go to Resources
3. Tap your PDF - it will show in the list with a purple badge
4. Currently shows info (PDF viewer coming soon!)

## Tips

✅ **File Names:** Avoid spaces in filenames (use underscores: `my_notes.pdf` instead of `my notes.pdf`)

✅ **File Size:** Check file size in Windows Explorer (right-click → Properties)

✅ **Format:** Must be `.pdf` extension

✅ **Location:** Always put PDFs in the `documents/` folder

## Example Entry

If you have: `mathematics_class10.pdf` (3.4 MB)

Add this line to database.js:
```javascript
['Class 10 Mathematics', 'PDF', 'documents/mathematics_class10.pdf', '3.4 MB', teacherId],
```

## Need Help?

- PDFs show with **purple badge** in Resources screen
- Videos show with **blue badge**
- Images show with **green badge**
