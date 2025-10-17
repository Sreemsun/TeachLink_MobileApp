import SQLite from 'react-native-sqlite-storage';

// Enable promise-based API
SQLite.enablePromise(true);

let db;

// Initialize database
export const initDatabase = async () => {
  try {
    db = await SQLite.openDatabase({
      name: 'teachlink.db',
      location: 'default',
    });
    
    console.log('Database opened successfully');
    
    // Force reset for video update - drop resources table and recreate
    try {
      await db.executeSql('DROP TABLE IF EXISTS resources');
      console.log('Resources table dropped for update');
    } catch (error) {
      console.log('Error dropping resources:', error);
    }
    
    await createTables();
    return db;
  } catch (error) {
    console.error('Error opening database:', error);
    throw error;
  }
};

// Create all tables
const createTables = async () => {
  const queries = [
    // Teachers table
    `CREATE TABLE IF NOT EXISTS teachers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      subject TEXT,
      password TEXT NOT NULL,
      phone TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,
    
    // Students table
    `CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      grade TEXT NOT NULL,
      roll_number TEXT,
      attendance REAL DEFAULT 0,
      performance TEXT,
      teacher_id INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (teacher_id) REFERENCES teachers(id)
    )`,
    
    // Lesson Notes table
    `CREATE TABLE IF NOT EXISTS lesson_notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      subject TEXT NOT NULL,
      grade TEXT,
      content TEXT,
      teacher_id INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (teacher_id) REFERENCES teachers(id)
    )`,
    
    // Resources table
    `CREATE TABLE IF NOT EXISTS resources (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      type TEXT NOT NULL,
      file_path TEXT,
      size TEXT,
      downloads INTEGER DEFAULT 0,
      teacher_id INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (teacher_id) REFERENCES teachers(id)
    )`,
    
    // Community Posts table
    `CREATE TABLE IF NOT EXISTS community_posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT,
      author_name TEXT NOT NULL,
      likes INTEGER DEFAULT 0,
      comments INTEGER DEFAULT 0,
      teacher_id INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (teacher_id) REFERENCES teachers(id)
    )`,
    
    // Translations table (for offline use)
    `CREATE TABLE IF NOT EXISTS translations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      original_text TEXT NOT NULL,
      translated_text TEXT NOT NULL,
      from_language TEXT NOT NULL,
      to_language TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,
  ];

  try {
    for (const query of queries) {
      await db.executeSql(query);
    }
    console.log('All tables created successfully');
    
    // Insert default teacher for demo
    await insertDefaultData();
  } catch (error) {
    console.error('Error creating tables:', error);
    throw error;
  }
};

// Insert default data
const insertDefaultData = async () => {
  try {
    // Check if default teacher exists
    const [results] = await db.executeSql(
      'SELECT * FROM teachers WHERE email = ?',
      ['johnson@school.edu']
    );
    
    if (results.rows.length === 0) {
      // Insert default teacher
      await db.executeSql(
        `INSERT INTO teachers (name, email, subject, password, phone) 
         VALUES (?, ?, ?, ?, ?)`,
        ['Ms. Johnson', 'johnson@school.edu', 'Literature', 'password123', '+1234567890']
      );
      
      const [teacherResult] = await db.executeSql(
        'SELECT id FROM teachers WHERE email = ?',
        ['johnson@school.edu']
      );
      const teacherId = teacherResult.rows.item(0).id;
      
      // Insert sample students
      const students = [
        ['Aarav Patel', '5th Grade', 'ST001', 92, 'Excellent', teacherId],
        ['Diya Sharma', '5th Grade', 'ST002', 88, 'Good', teacherId],
        ['Rohan Kumar', '5th Grade', 'ST003', 95, 'Excellent', teacherId],
        ['Ananya Singh', '5th Grade', 'ST004', 78, 'Average', teacherId],
        ['Arjun Desai', '5th Grade', 'ST005', 85, 'Good', teacherId],
      ];
      
      for (const student of students) {
        await db.executeSql(
          `INSERT INTO students (name, grade, roll_number, attendance, performance, teacher_id) 
           VALUES (?, ?, ?, ?, ?, ?)`,
          student
        );
      }
      
      // Insert sample lesson notes
      const lessons = [
        ['Introduction to Fractions', 'Mathematics', '5th Grade', 'Complete lesson on fractions...', teacherId],
        ['Solar System Basics', 'Science', '5th Grade', 'Overview of planets...', teacherId],
        ['English Grammar - Tenses', 'English', '5th Grade', 'Past, present, future tenses...', teacherId],
      ];
      
      for (const lesson of lessons) {
        await db.executeSql(
          `INSERT INTO lesson_notes (title, subject, grade, content, teacher_id) 
           VALUES (?, ?, ?, ?, ?)`,
          lesson
        );
      }
      
      // Insert sample video resources
      const resources = [
        //ADD YOUR PDFs BELOW THIS LINE:
        ['QP', 'PDF', 'documents/QP.pdf', '0.66 MB', teacherId],
        ['Additional', 'PDF', 'documents/Additional.pdf', '1.7 MB', teacherId],   
      ];
      
      for (const resource of resources) {
        await db.executeSql(
          `INSERT INTO resources (title, type, file_path, size, teacher_id) 
           VALUES (?, ?, ?, ?, ?)`,
          resource
        );
      }
      
      console.log('Default data inserted successfully');
    }
  } catch (error) {
    console.error('Error inserting default data:', error);
  }
};

// Teacher operations
export const teacherDB = {
  // Login
  login: async (email, password) => {
    try {
      const [results] = await db.executeSql(
        'SELECT * FROM teachers WHERE email = ? AND password = ?',
        [email, password]
      );
      
      if (results.rows.length > 0) {
        return results.rows.item(0);
      }
      return null;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },
  
  // Register
  register: async (name, email, subject, password, phone) => {
    try {
      await db.executeSql(
        `INSERT INTO teachers (name, email, subject, password, phone) 
         VALUES (?, ?, ?, ?, ?)`,
        [name, email, subject, password, phone]
      );
      return { success: true };
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  },
  
  // Get teacher by ID
  getById: async (id) => {
    try {
      const [results] = await db.executeSql(
        'SELECT * FROM teachers WHERE id = ?',
        [id]
      );
      return results.rows.item(0);
    } catch (error) {
      console.error('Error getting teacher:', error);
      throw error;
    }
  },
};

// Student operations
export const studentDB = {
  // Get all students for a teacher
  getAll: async (teacherId) => {
    try {
      const [results] = await db.executeSql(
        'SELECT * FROM students WHERE teacher_id = ? ORDER BY name',
        [teacherId]
      );
      
      const students = [];
      for (let i = 0; i < results.rows.length; i++) {
        students.push(results.rows.item(i));
      }
      return students;
    } catch (error) {
      console.error('Error getting students:', error);
      throw error;
    }
  },
  
  // Add student
  add: async (name, grade, rollNumber, teacherId) => {
    try {
      await db.executeSql(
        `INSERT INTO students (name, grade, roll_number, teacher_id) 
         VALUES (?, ?, ?, ?)`,
        [name, grade, rollNumber, teacherId]
      );
      return { success: true };
    } catch (error) {
      console.error('Error adding student:', error);
      throw error;
    }
  },
  
  // Update student
  update: async (id, data) => {
    try {
      const { name, grade, rollNumber, attendance, performance } = data;
      await db.executeSql(
        `UPDATE students 
         SET name = ?, grade = ?, roll_number = ?, attendance = ?, performance = ? 
         WHERE id = ?`,
        [name, grade, rollNumber, attendance, performance, id]
      );
      return { success: true };
    } catch (error) {
      console.error('Error updating student:', error);
      throw error;
    }
  },
  
  // Delete student
  delete: async (id) => {
    try {
      await db.executeSql('DELETE FROM students WHERE id = ?', [id]);
      return { success: true };
    } catch (error) {
      console.error('Error deleting student:', error);
      throw error;
    }
  },
};

// Lesson Notes operations
export const lessonNotesDB = {
  // Get all lesson notes
  getAll: async (teacherId) => {
    try {
      const [results] = await db.executeSql(
        'SELECT * FROM lesson_notes WHERE teacher_id = ? ORDER BY created_at DESC',
        [teacherId]
      );
      
      const notes = [];
      for (let i = 0; i < results.rows.length; i++) {
        notes.push(results.rows.item(i));
      }
      return notes;
    } catch (error) {
      console.error('Error getting lesson notes:', error);
      throw error;
    }
  },
  
  // Add lesson note
  add: async (title, subject, grade, content, teacherId) => {
    try {
      await db.executeSql(
        `INSERT INTO lesson_notes (title, subject, grade, content, teacher_id) 
         VALUES (?, ?, ?, ?, ?)`,
        [title, subject, grade, content, teacherId]
      );
      return { success: true };
    } catch (error) {
      console.error('Error adding lesson note:', error);
      throw error;
    }
  },
  
  // Delete lesson note
  delete: async (id) => {
    try {
      await db.executeSql('DELETE FROM lesson_notes WHERE id = ?', [id]);
      return { success: true };
    } catch (error) {
      console.error('Error deleting lesson note:', error);
      throw error;
    }
  },
};

// Community posts operations
export const communityDB = {
  // Get all posts
  getAll: async () => {
    try {
      const [results] = await db.executeSql(
        'SELECT * FROM community_posts ORDER BY created_at DESC'
      );
      
      const posts = [];
      for (let i = 0; i < results.rows.length; i++) {
        posts.push(results.rows.item(i));
      }
      return posts;
    } catch (error) {
      console.error('Error getting community posts:', error);
      throw error;
    }
  },
  
  // Add post
  add: async (title, content, authorName, teacherId) => {
    try {
      await db.executeSql(
        `INSERT INTO community_posts (title, content, author_name, teacher_id) 
         VALUES (?, ?, ?, ?)`,
        [title, content, authorName, teacherId]
      );
      return { success: true };
    } catch (error) {
      console.error('Error adding post:', error);
      throw error;
    }
  },
  
  // Like post
  like: async (id) => {
    try {
      await db.executeSql(
        'UPDATE community_posts SET likes = likes + 1 WHERE id = ?',
        [id]
      );
      return { success: true };
    } catch (error) {
      console.error('Error liking post:', error);
      throw error;
    }
  },
};

// Resources operations
export const resourceDB = {
  // Get all resources by teacher
  getAll: async (teacherId) => {
    try {
      const [results] = await db.executeSql(
        'SELECT * FROM resources WHERE teacher_id = ? ORDER BY created_at DESC',
        [teacherId]
      );
      
      const resources = [];
      for (let i = 0; i < results.rows.length; i++) {
        resources.push(results.rows.item(i));
      }
      return resources;
    } catch (error) {
      console.error('Error getting resources:', error);
      throw error;
    }
  },
  
  // Get all resources (for all teachers)
  getAllResources: async () => {
    try {
      const [results] = await db.executeSql(
        'SELECT * FROM resources ORDER BY created_at DESC'
      );
      
      const resources = [];
      for (let i = 0; i < results.rows.length; i++) {
        resources.push(results.rows.item(i));
      }
      return resources;
    } catch (error) {
      console.error('Error getting all resources:', error);
      throw error;
    }
  },
  
  // Add resource
  add: async (title, type, filePath, size, teacherId) => {
    try {
      await db.executeSql(
        `INSERT INTO resources (title, type, file_path, size, teacher_id) 
         VALUES (?, ?, ?, ?, ?)`,
        [title, type, filePath, size, teacherId]
      );
      return { success: true };
    } catch (error) {
      console.error('Error adding resource:', error);
      throw error;
    }
  },
  
  // Delete resource
  delete: async (id) => {
    try {
      await db.executeSql('DELETE FROM resources WHERE id = ?', [id]);
      return { success: true };
    } catch (error) {
      console.error('Error deleting resource:', error);
      throw error;
    }
  },
  
  // Increment downloads
  incrementDownloads: async (id) => {
    try {
      await db.executeSql(
        'UPDATE resources SET downloads = downloads + 1 WHERE id = ?',
        [id]
      );
      return { success: true };
    } catch (error) {
      console.error('Error incrementing downloads:', error);
      throw error;
    }
  },
};

// Get database instance
export const getDatabase = () => db;

export default {
  initDatabase,
  teacherDB,
  studentDB,
  lessonNotesDB,
  communityDB,
  resourceDB,
  getDatabase,
};
