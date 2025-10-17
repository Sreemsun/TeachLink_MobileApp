# TeachLink Database Documentation

## 📊 **Database Overview**

TeachLink uses **SQLite** for local offline database storage. All data is stored on your device and doesn't require internet connection.

---

## 🗄️ **Database Schema**

### 1. **Teachers Table**
Stores teacher account information.

| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Primary key (auto-increment) |
| name | TEXT | Teacher's full name |
| email | TEXT | Unique email address (used for login) |
| subject | TEXT | Teaching subject |
| password | TEXT | Account password |
| phone | TEXT | Contact number |
| created_at | DATETIME | Account creation timestamp |

### 2. **Students Table**
Manages student information.

| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Primary key (auto-increment) |
| name | TEXT | Student's full name |
| grade | TEXT | Grade/class level |
| roll_number | TEXT | Student roll number |
| attendance | REAL | Attendance percentage (0-100) |
| performance | TEXT | Performance rating (Excellent/Good/Average) |
| teacher_id | INTEGER | Foreign key to teachers table |
| created_at | DATETIME | Record creation timestamp |

### 3. **Lesson Notes Table**
Stores AI-generated and manual lesson plans.

| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Primary key (auto-increment) |
| title | TEXT | Lesson note title |
| subject | TEXT | Subject area |
| grade | TEXT | Target grade level |
| content | TEXT | Full lesson note content |
| teacher_id | INTEGER | Foreign key to teachers table |
| created_at | DATETIME | Creation timestamp |

### 4. **Resources Table**
Manages uploaded teaching resources.

| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Primary key (auto-increment) |
| title | TEXT | Resource title |
| type | TEXT | File type (PDF, DOC, PPT, etc.) |
| file_path | TEXT | Local file storage path |
| size | TEXT | File size |
| downloads | INTEGER | Download count |
| teacher_id | INTEGER | Foreign key to teachers table |
| created_at | DATETIME | Upload timestamp |

### 5. **Community Posts Table**
Stores teacher community discussions and posts.

| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Primary key (auto-increment) |
| title | TEXT | Post title |
| content | TEXT | Post body/description |
| author_name | TEXT | Author's name |
| likes | INTEGER | Number of likes (default 0) |
| comments | INTEGER | Number of comments (default 0) |
| teacher_id | INTEGER | Foreign key to teachers table |
| created_at | DATETIME | Post creation timestamp |

### 6. **Translations Table**
Caches translation history for offline use.

| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Primary key (auto-increment) |
| original_text | TEXT | Text before translation |
| translated_text | TEXT | Translated result |
| from_language | TEXT | Source language code |
| to_language | TEXT | Target language code |
| created_at | DATETIME | Translation timestamp |

---

## 🔧 **Database API Functions**

### Teacher Operations

```javascript
import { teacherDB } from '../database/database';

// Login
const teacher = await teacherDB.login(email, password);

// Register new teacher
await teacherDB.register(name, email, subject, password, phone);

// Get teacher by ID
const teacher = await teacherDB.getById(teacherId);
```

### Student Operations

```javascript
import { studentDB } from '../database/database';

// Get all students for a teacher
const students = await studentDB.getAll(teacherId);

// Add new student
await studentDB.add(name, grade, rollNumber, teacherId);

// Update student information
await studentDB.update(studentId, {
  name: 'Updated Name',
  grade: '6th Grade',
  rollNumber: 'ST001',
  attendance: 95,
  performance: 'Excellent'
});

// Delete student
await studentDB.delete(studentId);
```

### Lesson Notes Operations

```javascript
import { lessonNotesDB } from '../database/database';

// Get all lesson notes
const notes = await lessonNotesDB.getAll(teacherId);

// Create new lesson note
await lessonNotesDB.add(title, subject, grade, content, teacherId);

// Delete lesson note
await lessonNotesDB.delete(noteId);
```

### Community Operations

```javascript
import { communityDB } from '../database/database';

// Get all community posts
const posts = await communityDB.getAll();

// Create new post
await communityDB.add(title, content, authorName, teacherId);

// Like a post
await communityDB.like(postId);
```

---

## 🚀 **Database Initialization**

The database is automatically initialized when the app starts:

1. **App.tsx** loads the database on startup
2. Creates all tables if they don't exist
3. Inserts demo data for testing:
   - Default teacher: `johnson@school.edu` / `password123`
   - 5 sample students
   - 3 sample lesson notes

---

## 📝 **Demo Login Credentials**

**Email:** `johnson@school.edu`  
**Password:** `password123`

---

## 💾 **Data Storage Location**

- **Android:** `/data/data/com.teachlink/databases/teachlink.db`
- **iOS:** `Library/LocalDatabase/teachlink.db`

Data persists even when the app is closed and survives phone restarts.

---

## 🔒 **Data Security**

### Current Implementation:
- Local SQLite database (offline only)
- Passwords stored in plain text (demo version)

### Production Recommendations:
1. **Hash passwords** using bcrypt or similar
2. **Encrypt sensitive data** in the database
3. **Add backup/sync** to cloud storage
4. **Implement proper authentication** with JWT tokens
5. **Add data export** functionality

---

## 🔄 **Database Migrations**

To update the database schema in future versions:

```javascript
// In database.js, add version checking
const DATABASE_VERSION = 2;

const upgradeDatabase = async (db, oldVersion, newVersion) => {
  if (oldVersion < 2) {
    // Add new column
    await db.executeSql(
      'ALTER TABLE students ADD COLUMN email TEXT'
    );
  }
};
```

---

## 🧪 **Testing Database**

To test database functionality:

1. **Clear app data** to reset database
2. **Login** with demo credentials
3. **Add students** in Students screen
4. **Create lesson notes** in AI Lesson Notes
5. **Pull to refresh** to reload data from database

---

## 🛠️ **Troubleshooting**

### Issue: "Unable to open database"
**Solution:** Ensure SQLite permissions in `AndroidManifest.xml`

### Issue: "Table doesn't exist"
**Solution:** Clear app data and restart to recreate tables

### Issue: "Data not saving"
**Solution:** Check AsyncStorage for teacherId - must be logged in

---

## 📦 **Dependencies**

```json
{
  "react-native-sqlite-storage": "^6.0.1",
  "@react-native-async-storage/async-storage": "^1.21.0"
}
```

---

## 🎯 **Future Enhancements**

- [ ] Backend API integration for cloud sync
- [ ] Real-time collaboration features
- [ ] File attachment support for resources
- [ ] Advanced search and filtering
- [ ] Data export (CSV, PDF)
- [ ] Backup and restore functionality
- [ ] Multiple teacher accounts switching
- [ ] Offline-first sync strategy

---

## 📞 **Support**

For database-related issues or questions, check:
- `src/database/database.js` - Main database file
- Console logs for SQL errors
- Clear app data to reset database

---

**TeachLink Database v1.0** - Local-first education management system
