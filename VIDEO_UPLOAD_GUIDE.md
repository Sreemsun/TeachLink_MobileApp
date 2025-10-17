# 📹 How to Add Your Videos to TeachLink App

## Quick Start - 3 Easy Ways

### Method 1: Automatic (Using Python Script) ⭐ RECOMMENDED

1. **Run the Python script:**
   ```
   cd C:\Sreemsun\appp\TeachLink
   python add_video.py
   ```

2. **Follow the prompts:**
   - Enter the path to your video file
   - Enter a title for the video
   - Script will copy the file and give you the database code

3. **Add to database:**
   - Open `C:\Sreemsun\appp\TeachLink\src\database\database.js`
   - Find line ~170 (the resources array)
   - Paste the line the script gave you

4. **Rebuild and install** (commands will be shown by script)

---

### Method 2: Manual (Copy Files Yourself)

1. **Copy your videos to:**
   ```
   C:\Sreemsun\appp\TeachLink\android\app\src\main\assets\videos\
   ```
   
   Example: Copy `my_lesson.mp4` there

2. **Edit database.js:**
   Open: `C:\Sreemsun\appp\TeachLink\src\database\database.js`
   
   Find the resources array (line ~170) and add:
   ```javascript
   ['My Lesson Title', 'VIDEO', 'videos/my_lesson.mp4', '50 MB', teacherId],
   ```

3. **Rebuild the app:**
   ```powershell
   cd C:\Sreemsun\appp\TeachLink
   
   npx react-native bundle --platform android --dev false --entry-file index.js --bundle-output android/app/src/main/assets/index.android.bundle --assets-dest android/app/src/main/res
   
   cd android
   $env:JAVA_HOME="C:\Program Files\Microsoft\jdk-17.0.16.8-hotspot"
   .\gradlew.bat assembleDebug
   
   cd ..
   C:\Users\SREEMSUN\AppData\Local\Android\Sdk\platform-tools\adb.exe install -r android\app\build\outputs\apk\debug\app-debug.apk
   ```

---

### Method 3: Bulk Add (Multiple Videos at Once)

1. **Copy all your videos to the assets folder:**
   ```
   C:\Sreemsun\appp\TeachLink\android\app\src\main\assets\videos\
   ```

2. **List your files and note their sizes**

3. **Edit database.js** and add all entries at once:
   ```javascript
   const resources = [
     ['Math Lesson 1', 'VIDEO', 'videos/math1.mp4', '45 MB', teacherId],
     ['Math Lesson 2', 'VIDEO', 'videos/math2.mp4', '52 MB', teacherId],
     ['Science Demo', 'VIDEO', 'videos/science.mp4', '67 MB', teacherId],
     // ... add more
   ];
   ```

4. **Rebuild once** (see Method 2 step 3)

---

## 📁 Folder Structure

```
C:\Sreemsun\appp\TeachLink\android\app\src\main\assets\
├── videos/          ← Put your MP4, AVI, MOV files here
├── documents/       ← Put your PDF files here
├── images/          ← Put your JPG, PNG files here
└── index.android.bundle (auto-generated)
```

---

## 📝 Database Entry Format

For each file, add a line like this in the resources array:

```javascript
['Title', 'TYPE', 'folder/filename', 'SIZE', teacherId],
```

**Examples:**

```javascript
// Video
['Physics Tutorial', 'VIDEO', 'videos/physics.mp4', '89.5 MB', teacherId],

// PDF
['Math Worksheet', 'PDF', 'documents/worksheet.pdf', '2.3 MB', teacherId],

// Image
['World Map', 'IMAGE', 'images/world_map.jpg', '5.1 MB', teacherId],
```

---

## ⚠️ Important Tips

1. **File Names:** Use simple names without spaces
   - ✅ Good: `physics_lesson.mp4`
   - ❌ Bad: `Physics Lesson (Final Version).mp4`

2. **File Size:** Keep videos under 100MB each if possible

3. **Supported Formats:**
   - Videos: MP4, AVI, MOV, MKV
   - Documents: PDF
   - Images: JPG, PNG, GIF

4. **APK Size:** The more videos you add, the larger your APK becomes

---

## 🐛 Troubleshooting

**Q: Video doesn't show up in the app?**
- Check if you added the entry to database.js
- Make sure you rebuilt the app after adding
- Check the file path matches exactly

**Q: Build fails after adding videos?**
- Check database.js syntax (commas, brackets)
- Make sure file exists in assets folder

**Q: App crashes when viewing resource?**
- This is normal - it's a demo. The videos are stored but need a video player implementation

---

## 📞 Need Help?

If you have any issues, check:
1. File is in the correct assets folder
2. Database entry is correct
3. App was rebuilt after changes
4. APK was reinstalled on phone

