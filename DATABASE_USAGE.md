# 📚 TeachLink Database Usage Guide

## 🎯 **Quick Start**

Your TeachLink app now has a complete **offline database system**! All data is saved on your phone and works without internet.

---

## 🔐 **Login to Test**

Use these demo credentials:

```
Email: johnson@school.edu
Password: password123
```

The database comes pre-loaded with:
- ✅ 1 Demo teacher account
- ✅ 5 Sample students (Aarav, Diya, Rohan, Ananya, Arjun)
- ✅ 3 Sample lesson notes (Fractions, Solar System, Grammar)

---

## 📱 **Features Now Working**

### 1. **Login Screen**
- ✅ Real authentication against database
- ✅ Shows error if wrong credentials
- ✅ Saves your session (stays logged in)

### 2. **Students Screen** 
- ✅ Loads students from database
- ✅ Shows real statistics (count, attendance, performance)
- ✅ Pull down to refresh data
- ✅ Student colors based on performance:
  - 🟢 Green = Excellent
  - 🔵 Blue = Good
  - 🟠 Orange = Average

### 3. **AI Lesson Notes Screen**
- ✅ Create new lesson notes (fills in template)
- ✅ Saves to database instantly
- ✅ View all your lesson notes
- ✅ **Long press** any note to delete it
- ✅ Pull down to refresh
- ✅ Shows creation date for each note

---

## 🆕 **How to Use New Features**

### Creating a Lesson Note:

1. Go to **"AI Lesson Notes"** screen
2. Fill in:
   - **Topic**: e.g., "Photosynthesis"
   - **Subject**: e.g., "Science" 
   - **Grade**: e.g., "7th Grade"
3. Tap **"Generate Notes"**
4. Note is saved and appears in the list below!

### Deleting a Lesson Note:

1. Find the note in the list
2. **Long press** on it
3. Confirm deletion

### Viewing Students:

1. Open **"Students"** screen
2. See all students with their:
   - Name and grade
   - Attendance percentage
   - Performance rating
3. Pull down to refresh data

---

## 💾 **Data Persistence**

### What Gets Saved:
- ✅ Your login session (stays logged in)
- ✅ All students you add
- ✅ All lesson notes you create
- ✅ Community posts (future)
- ✅ Resources uploaded (future)
- ✅ Dark mode preference

### When Data is Saved:
- **Instantly** when you create/edit
- **Survives** app restarts
- **Survives** phone restarts
- **Works offline** (no internet needed)

---

## 🔄 **Syncing Data**

### Current Version (v1.0):
- Data stored **only on your phone**
- No cloud backup yet
- No syncing between devices

### Future Update (Coming Soon):
- Cloud backup option
- Sync across multiple devices
- Share data with other teachers
- Export data to CSV/PDF

---

## 🧪 **Testing the Database**

### Test Scenario 1: Login
```
1. Open app
2. Enter: johnson@school.edu / password123
3. Should login successfully
4. Wrong password should show error
```

### Test Scenario 2: Create Lesson Note
```
1. Go to AI Lesson Notes
2. Enter: Topic="Gravity", Subject="Physics", Grade="9th"
3. Tap "Generate Notes"
4. New note appears at top of list
5. Long press to delete it
```

### Test Scenario 3: View Students
```
1. Go to Students screen
2. Should see 5 students loaded
3. Stats show: 5 total, ~88% attendance, 2 excellent
4. Pull down to refresh
```

### Test Scenario 4: Stay Logged In
```
1. Login to app
2. Close app completely
3. Reopen app
4. Should still be logged in!
```

---

## 🐛 **Troubleshooting**

### Problem: "Login not working"
**Solution:** 
- Make sure you're using: `johnson@school.edu`
- Password is case-sensitive: `password123`

### Problem: "No students showing"
**Solution:**
- Pull down to refresh
- Check that you're logged in
- Clear app data and restart

### Problem: "Lesson notes not saving"
**Solution:**
- Make sure all fields are filled
- Check you're logged in
- Look for error in console

### Problem: "App crashes on startup"
**Solution:**
- Reinstall the app
- Database will recreate automatically
- Demo data will be re-inserted

---

## 📊 **Database Tables**

Your app now has 6 database tables:

1. **teachers** - Login accounts
2. **students** - Student records  
3. **lesson_notes** - AI-generated lessons
4. **resources** - Teaching materials
5. **community_posts** - Teacher discussions
6. **translations** - Translation history

See `DATABASE.md` for complete schema details.

---

## 🎓 **Adding Your Own Data**

### To Add More Students (Code):
```javascript
import { studentDB } from '../database/database';
import AsyncStorage from '@react-native-async-storage/async-storage';

const teacherId = await AsyncStorage.getItem('teacherId');
await studentDB.add('New Student', '6th Grade', 'ST006', teacherId);
```

### To Create Your Own Teacher Account:
```javascript
import { teacherDB } from '../database/database';

await teacherDB.register(
  'Your Name',
  'your@email.com',
  'Your Subject',
  'your_password',
  '+1234567890'
);
```

---

## 🚀 **Next Steps**

1. ✅ **Test the login** with demo credentials
2. ✅ **Create a lesson note** to see it save
3. ✅ **View students** screen to see database in action
4. ✅ **Close and reopen** app to see data persists
5. ⏭️ **Stay tuned** for community posts and resources features!

---

## 📖 **Complete Documentation**

- **DATABASE.md** - Full database schema and API reference
- **README.md** - App overview and setup
- **API_INTEGRATION.md** - Backend integration guide

---

## 🎉 **You're All Set!**

Your TeachLink app now has a complete database system working offline. All your data is saved securely on your device!

**Login now with:** `johnson@school.edu` / `password123`

Happy teaching! 📚✨
