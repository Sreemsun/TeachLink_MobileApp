import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  ActivityIndicator,
  RefreshControl,
  Alert,
  Modal,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { lessonNotesDB } from '../database/database';
import axios from 'axios';

const AILessonNotesScreen = ({navigation}) => {
  const [topic, setTopic] = useState('');
  const [grade, setGrade] = useState('');
  const [subject, setSubject] = useState('');
  const [recentNotes, setRecentNotes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  const loadLessonNotes = async () => {
    try {
      const teacherId = await AsyncStorage.getItem('teacherId');
      if (teacherId) {
        const notes = await lessonNotesDB.getAll(parseInt(teacherId));
        setRecentNotes(notes);
      }
    } catch (error) {
      console.error('Error loading lesson notes:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadLessonNotes();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadLessonNotes();
    setRefreshing(false);
  };

  const tryHuggingFaceAPI = async (prompt) => {
    const response = await axios.post(
      'https://api-inference.huggingface.co/models/meta-llama/Llama-3.2-3B-Instruct',
      {
        inputs: prompt,
        parameters: {
          max_new_tokens: 1500,
          temperature: 0.8,
          top_p: 0.95,
          return_full_text: false,
        },
        options: {
          wait_for_model: true,
        }
      },
      {
        headers: {'Content-Type': 'application/json'},
        timeout: 90000,
      }
    );

    if (response.data) {
      if (Array.isArray(response.data) && response.data[0]?.generated_text) {
        return response.data[0].generated_text.trim();
      } else if (response.data.generated_text) {
        return response.data.generated_text.trim();
      }
    }
    throw new Error('Invalid Hugging Face response');
  };

  const tryTogetherAPI = async (prompt) => {
    const response = await axios.post(
      'https://api.together.xyz/v1/completions',
      {
        model: 'mistralai/Mixtral-8x7B-Instruct-v0.1',
        prompt: prompt,
        max_tokens: 1500,
        temperature: 0.7,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer free-trial',
        },
        timeout: 30000,
      }
    );

    if (response.data?.choices?.[0]?.text) {
      return response.data.choices[0].text.trim();
    }
    throw new Error('Invalid Together API response');
  };

  const generateLessonWithAI = async () => {
    if (!topic || !grade || !subject) {
      Alert.alert('Missing Information', 'Please fill in all fields');
      return;
    }

    setIsGenerating(true);
    
    const prompt = `Create a comprehensive lesson plan for teaching "${topic}" in ${subject} for grade ${grade}.

Include these sections:
1. LEARNING OBJECTIVES (5 clear objectives)
2. INTRODUCTION (10 min - hook and activation)
3. MAIN CONTENT (25 min - key concepts with examples)
4. GUIDED PRACTICE (15 min - hands-on activities)
5. DIFFERENTIATION (for different learning levels)
6. ASSESSMENT (checking understanding)
7. HOMEWORK (practice assignments)
8. RESOURCES (materials needed)
9. TEACHER NOTES (tips and strategies)

Make it detailed and ready to use in a real classroom.`;
    
    try {
      let aiGeneratedText = '';
      let aiProvider = '';
      
      // Try Hugging Face first (free, no key needed)
      try {
        console.log('Trying Hugging Face AI...');
        aiGeneratedText = await tryHuggingFaceAPI(prompt);
        aiProvider = 'Hugging Face Llama 3.2';
      } catch (hfError) {
        console.log('Hugging Face failed:', hfError.message);
        
        // Try Together AI as backup
        try {
          console.log('Trying Together AI...');
          aiGeneratedText = await tryTogetherAPI(prompt);
          aiProvider = 'Together AI Mixtral';
        } catch (togetherError) {
          console.log('Together AI failed:', togetherError.message);
          throw new Error('All AI services unavailable');
        }
      }

      // Format the AI response
      const lessonContent = `AI-GENERATED LESSON PLAN: ${topic}
===============================================

Subject: ${subject}
Grade Level: ${grade}
Generated: ${new Date().toLocaleDateString()}

${aiGeneratedText}

===============================================
Generated by TeachLink AI Assistant
Powered by ${aiProvider}
===============================================`;

      setGeneratedContent(lessonContent);
      setShowPreview(true);
    } catch (error) {
      console.error('All AI services failed:', error);
      
      // Use comprehensive offline template
      const offlineLessonContent = generateOfflineTemplate(topic, subject, grade);
      setGeneratedContent(offlineLessonContent);
      setShowPreview(true);
      
      Alert.alert(
        'Offline Template Generated',
        'AI services are currently unavailable. A comprehensive lesson plan template has been created for you.',
        [{text: 'OK'}]
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const generateOfflineTemplate = (topic, subject, grade) => {
    // Subject-specific adaptations
    const getSubjectSpecificContent = () => {
      const lowerSubject = subject.toLowerCase();
      
      if (lowerSubject.includes('math') || lowerSubject.includes('algebra') || lowerSubject.includes('geometry')) {
        return {
          hook: `Present a real-world problem involving ${topic} (e.g., budgeting, measurements, patterns in nature)`,
          practice: `Solve 3-5 practice problems together on the board, showing step-by-step solutions`,
          activity: `Math stations: Problem-solving cards, digital practice on tablets, peer tutoring pairs`,
          assessment: `Exit ticket with 3 problems of increasing difficulty, plus one word problem application`,
        };
      } else if (lowerSubject.includes('science') || lowerSubject.includes('biology') || lowerSubject.includes('chemistry') || lowerSubject.includes('physics')) {
        return {
          hook: `Conduct a simple demonstration or show a video clip related to ${topic} to spark curiosity`,
          practice: `Hands-on experiment or lab activity investigating ${topic} with the scientific method`,
          activity: `Lab stations: Observation, data collection, hypothesis testing, recording findings`,
          assessment: `Lab report or science journal entry explaining observations and conclusions`,
        };
      } else if (lowerSubject.includes('english') || lowerSubject.includes('language') || lowerSubject.includes('literature')) {
        return {
          hook: `Read an engaging excerpt, poem, or quote related to ${topic} and discuss initial reactions`,
          practice: `Close reading exercise with annotation, identifying key literary devices or language features`,
          activity: `Writing workshop: Draft paragraphs, peer review sessions, vocabulary building games`,
          assessment: `Written response or creative piece demonstrating understanding of ${topic}`,
        };
      } else if (lowerSubject.includes('history') || lowerSubject.includes('social')) {
        return {
          hook: `Display a primary source (photo, document, artifact) related to ${topic} and ask analytical questions`,
          practice: `Timeline creation or map analysis showing the development and impact of ${topic}`,
          activity: `Role-play historical scenarios, debate differing perspectives, analyze cause and effect`,
          assessment: `Short essay or presentation explaining significance of ${topic} in historical context`,
        };
      } else {
        return {
          hook: `Present an interesting fact, question, or scenario related to ${topic} to engage students`,
          practice: `Guided exploration with examples and non-examples of key concepts`,
          activity: `Interactive stations: Collaborative projects, discussions, hands-on materials`,
          assessment: `Formative check with questions, demonstrations, or short written responses`,
        };
      }
    };

    const subjectContent = getSubjectSpecificContent();
    
    return `COMPREHENSIVE LESSON PLAN: ${topic}
===============================================

LESSON OVERVIEW
----------------------------------------
Subject: ${subject}
Grade Level: Grade ${grade}
Duration: 45-50 minutes
Date: ${new Date().toLocaleDateString()}
Teacher: _____________________

LEARNING STANDARDS & OBJECTIVES
----------------------------------------
Standards Addressed:
- [Insert relevant state/national standards]
- [Common Core/Next Gen Science/etc.]

Learning Objectives (Students will be able to):

1. KNOWLEDGE: Define and explain the fundamental concepts of ${topic}
2. COMPREHENSION: Summarize the key principles and their relationships
3. APPLICATION: Apply understanding of ${topic} to solve problems or analyze examples
4. ANALYSIS: Compare and contrast different aspects of ${topic}
5. SYNTHESIS: Create original work demonstrating mastery of ${topic} concepts
6. EVALUATION: Assess and justify conclusions related to ${topic}

Success Criteria:
✓ Students can accurately explain ${topic} in their own words
✓ Students demonstrate understanding through practice activities
✓ Students make connections to prior learning
✓ Students ask meaningful questions showing engagement

MATERIALS & RESOURCES NEEDED
----------------------------------------
Technology:
□ Computer/laptop with projector
□ Smart board or whiteboard
□ Student devices (tablets/computers) - optional
□ Internet access for videos/interactive content
□ Document camera for demonstrations

Physical Materials:
□ Textbook: ${subject} - Chapter on ${topic}
□ Student worksheets (1 per student + extras)
□ Chart paper and markers for group work
□ Index cards for exit tickets
□ Visual aids: posters, diagrams, models
□ Manipulatives (if applicable)

Printouts/Handouts:
□ Lesson worksheet (main activity)
□ Vocabulary list with definitions
□ Practice problems/exercises
□ Assessment rubric
□ Reference materials

PRE-LESSON PREPARATION
----------------------------------------
Before Class:
1. Arrange desks for group work (4-5 students per group)
2. Set up technology and test all equipment
3. Write essential questions on board
4. Prepare all handouts and materials
5. Review previous lesson content
6. Prepare differentiation materials

Key Vocabulary:
- [Term 1]: Definition relevant to ${topic}
- [Term 2]: Definition relevant to ${topic}
- [Term 3]: Definition relevant to ${topic}
- [Term 4]: Definition relevant to ${topic}

LESSON PROCEDURES
===============================================

WARM-UP / DO NOW (5 minutes)
----------------------------------------
As students enter:
- Display a thought-provoking question on the board about ${topic}
- Students write response in journals or on sticky notes
- Quick pair-share to activate prior knowledge

Example Questions:
• "What do you already know about ${topic}?"
• "Where have you encountered ${topic} in real life?"
• "What questions do you have about ${topic}?"

INTRODUCTION / HOOK (10 minutes)
----------------------------------------
Engaging Opening:
${subjectContent.hook}

Learning Goals Preview:
- Share today's objectives with students
- Explain WHY this lesson matters
- Connect to previous lessons and future learning
- Show relevance to students' lives

Essential Questions:
1. What is ${topic} and why is it important?
2. How does ${topic} relate to ${subject}?
3. How can we apply ${topic} in real situations?

Prior Knowledge Check:
- Quick formative assessment (thumbs up/down, poll)
- Address misconceptions proactively
- Build bridge from known to new content

DIRECT INSTRUCTION (15 minutes)
----------------------------------------
Core Concept 1: Foundations of ${topic}
• Introduce main definitions and terminology
• Use visual aids (diagrams, charts, images)
• Provide clear, concrete examples
• Think-aloud to model reasoning process

Teaching Strategy: Gradual Release of Responsibility
- "I DO" - Teacher demonstrates/explains (5 min)
- "WE DO" - Guided practice together (5 min)
- "YOU DO" - Independent application (5 min)

Core Concept 2: Key Components & Relationships
• Break down complex ideas into manageable parts
• Show connections between concepts
• Use analogies appropriate for grade ${grade}
• Provide both examples and non-examples

Core Concept 3: Applications & Extensions
• Demonstrate real-world applications of ${topic}
• Connect to students' experiences and interests
• Show interdisciplinary connections
• Discuss current events or practical uses

Instructional Strategies:
✓ Frequent comprehension checks (every 3-5 minutes)
✓ Call on mix of volunteers and non-volunteers
✓ Use wait time after asking questions
✓ Encourage student questions and discussions
✓ Monitor body language for confusion

GUIDED PRACTICE (15 minutes)
----------------------------------------
${subjectContent.practice}

Activity 1: Collaborative Exploration (8 minutes)
Setup:
- Divide class into groups of 3-4 students
- Assign roles: Leader, Recorder, Presenter, Timekeeper
- Provide each group with task cards or worksheets

Task:
Students work together to:
1. Analyze examples of ${topic}
2. Complete practice exercises
3. Create a visual representation (poster/diagram)
4. Prepare brief presentation of findings

Teacher Role:
- Circulate among groups
- Ask probing questions
- Provide scaffolding as needed
- Note common misconceptions
- Encourage peer teaching

Activity 2: Individual Practice (7 minutes)
${subjectContent.activity}

Students independently:
- Complete 5-7 practice problems/questions
- Apply concepts learned about ${topic}
- Self-check using answer key
- Flag questions for review

Teacher monitors:
- Provide individual support
- Identify students needing extra help
- Note who's ready for challenge activities
- Collect formative data

DIFFERENTIATION STRATEGIES
----------------------------------------
For Advanced Learners:
• Challenge: Extension problems with increased complexity
• Research project: Deep dive into advanced aspect of ${topic}
• Leadership: Help teach struggling peers
• Creative task: Design a project/presentation on ${topic}
• Higher-order thinking: Analysis, synthesis, evaluation tasks

For Students Needing Support:
• Simplified: Break instructions into smaller steps
• Visual aids: Graphic organizers, anchor charts, models
• Modified: Reduced number of problems or simplified text
• Technology: Educational apps, video tutorials, audio books
• Peer support: Strategic pairing with helpful classmates
• Extra time: Extended deadlines or shortened assignments
• Alternative: Different format to demonstrate learning

For English Language Learners:
• Vocabulary: Pre-teach key terms with visuals
• Sentence frames: Provide language scaffolds
• Translation: Use native language resources
• Modeling: Show examples of completed work
• Repetition: Review concepts multiple times

For Different Learning Styles:
• Visual: Diagrams, videos, color-coding, charts
• Auditory: Discussions, explanations, audio resources
• Kinesthetic: Hands-on activities, movement, manipulatives
• Reading/Writing: Texts, notes, written reflections

ASSESSMENT & EVALUATION
----------------------------------------
Formative Assessment (Throughout Lesson):
${subjectContent.assessment}

• Observation: Monitor participation and understanding
• Questions: Cold calling, think-pair-share responses
• Whiteboards: Students show work/answers
• Thumbs up/down: Quick comprehension checks
• Exit ticket: 3-2-1 (3 things learned, 2 questions, 1 connection)

Summative Assessment (Future):
• Quiz on ${topic} (next week)
• Project incorporating ${topic} concepts
• Unit test including ${topic} material
• Presentation demonstrating mastery

Assessment Questions:
1. What are the main concepts of ${topic}? (Knowledge)
2. How would you explain ${topic} to someone? (Comprehension)
3. Give an example of ${topic} in real life. (Application)
4. Compare ${topic} to [related concept]. (Analysis)
5. What if [scenario]? How would ${topic} apply? (Evaluation)

Success Indicators:
✓ 80%+ students can define ${topic} correctly
✓ 75%+ students complete practice with accuracy
✓ Active participation in discussions
✓ Quality of questions asked
✓ Exit ticket responses show understanding

CLOSURE / WRAP-UP (5 minutes)
----------------------------------------
Review & Summarization:
• Revisit learning objectives - were they met?
• Ask students to summarize key points
• Address any remaining questions
• Clarify common misconceptions observed

Reflection Prompts:
- "What was the most important thing you learned today?"
- "What are you still wondering about ${topic}?"
- "How does ${topic} connect to what we learned before?"
- "Where might you use ${topic} outside of school?"

Preview Next Lesson:
• Brief mention of tomorrow's topic
• How today's lesson connects to upcoming content
• Build anticipation and curiosity

Exit Ticket:
Students complete before leaving:
□ 3-2-1: 3 facts learned, 2 interesting things, 1 question
□ OR Quick quiz (3 questions)
□ OR Reflection on learning

HOMEWORK / EXTENSION ACTIVITIES
----------------------------------------
Required Assignment (15-20 minutes):
1. Complete worksheet: Practice problems on ${topic}
   - Page ___ problems 1-15 (odd numbers)
   - Show all work and explain reasoning

2. Reading: Textbook pages ___ - ___
   - Take notes on key concepts
   - Write 3 questions about the reading

Optional Extensions (Choose One):
□ Research: Find 2-3 real-world examples of ${topic}
  - Write short paragraph explaining each
  - Be prepared to share with class

□ Creative: Create a poster, infographic, or video
  - Explain ${topic} in a creative way
  - Must include definitions and examples

□ Application: Solve a real-world problem
  - Use ${topic} to solve provided scenario
  - Write up solution with explanation

□ Reflection: Journal entry (1 page)
  - How might you use ${topic} in your life?
  - Connect to your interests or goals

Extra Practice Resources:
• Khan Academy video on ${topic}
• [Subject] learning app practice exercises
• Online quiz at [educational website]
• Study guide posted on class website

TEACHER REFLECTION & NOTES
----------------------------------------
Pacing Considerations:
⏰ If running short on time:
- Skip optional examples
- Reduce group work to 5 minutes
- Assign practice for homework

⏰ If extra time available:
- Extend group presentations
- Additional practice problems
- Student-led discussions
- Games or competitions

Common Student Difficulties:
⚠ Watch for confusion about: [specific concept]
⚠ Students often struggle with: [common error]
⚠ Misconception to address: [typical misunderstanding]

Tips for Success:
✓ Start with concrete examples before abstract
✓ Use multiple representations (visual, verbal, symbolic)
✓ Connect to prior learning frequently
✓ Encourage questions throughout
✓ Celebrate mistakes as learning opportunities
✓ Maintain brisk pace to sustain engagement
✓ Build in movement breaks if needed

Management Strategies:
• Attention signal: [your chosen method]
• Noise level expectations: Use 1-4 scale
• Group work guidelines: Clear roles and tasks
• Transition cues: Timer with music/chime
• Positive reinforcement: Praise specific behaviors

Professional Notes:
- Modifications made during lesson: _______
- What worked well: _______
- What to improve next time: _______
- Students needing follow-up: _______
- Ideas for future lessons: _______

CROSS-CURRICULAR CONNECTIONS
----------------------------------------
Links to Other Subjects:
• Mathematics: [How ${topic} connects]
• Science: [How ${topic} connects]
• Language Arts: [How ${topic} connects]
• Social Studies: [How ${topic} connects]
• Arts: [How ${topic} connects]

21st Century Skills Developed:
✓ Critical Thinking: Analysis and problem-solving
✓ Collaboration: Group work and peer learning
✓ Communication: Discussions and presentations
✓ Creativity: Application to new situations
✓ Digital Literacy: Technology integration

PARENT COMMUNICATION
----------------------------------------
At-Home Support Suggestions:
• Discuss ${topic} at dinner - ask about real examples
• Help with homework if student is stuck
• Review vocabulary terms together
• Encourage questions and curiosity

Resources for Parents:
• Class website: [website link]
• Tutorial videos: [resource links]
• Practice games: [educational apps/sites]
• Office hours: [time] for extra help

===============================================
Created by TeachLink Offline Template Generator
This is a comprehensive framework - customize based on:
- Your specific classroom needs
- Available resources and time
- Your students' learning levels  
- Your teaching style and preferences

Remember: This template is a starting point. Feel free to
modify, adapt, and make it your own! Every class is unique,
and you know your students best.
===============================================

QUICK REFERENCE CHECKLIST
----------------------------------------
Before Lesson:
□ Materials prepared and copied
□ Technology tested
□ Room arranged
□ Objectives posted
□ Homework ready to assign

During Lesson:
□ Hook students' attention
□ Clear explanations given
□ Check for understanding frequently
□ Keep students actively engaged
□ Differentiate as needed
□ Monitor time

After Lesson:
□ Exit tickets collected
□ Grade/review student work
□ Note adjustments for next time
□ Follow up with struggling students
□ Prepare next day's lesson

===============================================`;
  };

  const saveLessonNote = async () => {
    try {
      const teacherId = await AsyncStorage.getItem('teacherId');
      await lessonNotesDB.add(topic, subject, grade, generatedContent, parseInt(teacherId));
      
      Alert.alert('Success', 'Lesson note saved successfully!');
      setTopic('');
      setGrade('');
      setSubject('');
      setGeneratedContent('');
      setShowPreview(false);
      await loadLessonNotes();
    } catch (error) {
      console.error('Error saving lesson note:', error);
      Alert.alert('Error', 'Failed to save lesson note');
    }
  };

  const handleDelete = async (id) => {
    Alert.alert(
      'Delete Lesson Note',
      'Are you sure you want to delete this lesson note?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await lessonNotesDB.delete(id);
              await loadLessonNotes();
            } catch (error) {
              console.error('Error deleting lesson note:', error);
              Alert.alert('Error', 'Failed to delete lesson note');
            }
          },
        },
      ]
    );
  };

  const getSubjectColor = (subj) => {
    const colors = {
      'Mathematics': '#8B5CF6',
      'Science': '#3B82F6',
      'English': '#F59E0B',
      'History': '#EF4444',
      'Geography': '#10B981',
    };
    return colors[subj] || '#8B1538';
  };

  if (isLoading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#8B1538" />
        <Text style={styles.loadingText}>Loading lesson notes...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />
      <ScrollView 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#8B1538']} />
        }>
        <View style={styles.content}>
          <Text style={styles.title}>AI Lesson Notes Generator</Text>
          <Text style={styles.subtitle}>
            Generate lesson notes automatically using AI for any topic
          </Text>

          {/* Input Form */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Create New Lesson Notes</Text>
            
            <Text style={styles.label}>Topic</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Photosynthesis, World War II"
              value={topic}
              onChangeText={setTopic}
              placeholderTextColor="#9CA3AF"
            />

            <Text style={styles.label}>Subject</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Mathematics, Science"
              value={subject}
              onChangeText={setSubject}
              placeholderTextColor="#9CA3AF"
            />

            <Text style={styles.label}>Grade Level</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 5th Grade, 8th Standard"
              value={grade}
              onChangeText={setGrade}
              placeholderTextColor="#9CA3AF"
            />

            <TouchableOpacity 
              style={[styles.generateButton, isGenerating && styles.buttonDisabled]} 
              onPress={generateLessonWithAI}
              disabled={isGenerating}>
              {isGenerating ? (
                <ActivityIndicator color="#FFF" size="small" />
              ) : (
                <Icon name="auto-fix" size={20} color="#FFF" />
              )}
              <Text style={styles.generateButtonText}>
                {isGenerating ? 'Generating with AI...' : 'Generate with AI'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Recent Notes */}
          <Text style={styles.sectionTitle}>Recent Lesson Notes ({recentNotes.length})</Text>
          {recentNotes.length === 0 ? (
            <View style={styles.emptyState}>
              <Icon name="note-text-outline" size={64} color="#D1D5DB" />
              <Text style={styles.emptyText}>No lesson notes yet</Text>
              <Text style={styles.emptySubtext}>Generate your first AI lesson note above!</Text>
            </View>
          ) : (
            recentNotes.map(note => (
              <TouchableOpacity 
                key={note.id} 
                style={styles.noteCard}
                onPress={() => navigation.navigate('NoteViewer', {note})}
                onLongPress={() => handleDelete(note.id)}>
                <View style={[styles.noteIcon, {backgroundColor: getSubjectColor(note.subject)}]}>
                  <Text style={styles.noteIconText}>{note.title[0]}</Text>
                </View>
                <View style={styles.noteInfo}>
                  <Text style={styles.noteTitle}>{note.title}</Text>
                  <Text style={styles.noteSubject}>{note.subject} - {note.grade}</Text>
                </View>
                <Icon name="chevron-right" size={24} color="#9CA3AF" />
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>

      {/* Preview Modal */}
      <Modal
        visible={showPreview}
        animationType="slide"
        onRequestClose={() => setShowPreview(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Generated Lesson Plan</Text>
            <TouchableOpacity onPress={() => setShowPreview(false)}>
              <Icon name="close" size={24} color="#111827" />
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.modalContent}>
            <Text style={styles.previewText}>{generatedContent}</Text>
          </ScrollView>

          <View style={styles.modalActions}>
            <TouchableOpacity 
              style={styles.discardButton}
              onPress={() => {
                setShowPreview(false);
                setGeneratedContent('');
              }}>
              <Text style={styles.discardButtonText}>Discard</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.saveButton}
              onPress={saveLessonNote}>
              <Icon name="content-save" size={20} color="#FFF" />
              <Text style={styles.saveButtonText}>Save Lesson</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#8B1538',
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
    marginBottom: 24,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: '#111827',
    marginBottom: 16,
  },
  generateButton: {
    backgroundColor: '#8B1538',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  generateButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  noteCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  noteIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  noteIconText: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  noteInfo: {
    flex: 1,
  },
  noteTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  noteSubject: {
    fontSize: 13,
    color: '#6B7280',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#9CA3AF',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#D1D5DB',
    marginTop: 8,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  modalContent: {
    flex: 1,
    padding: 20,
  },
  previewText: {
    fontSize: 15,
    color: '#374151',
    lineHeight: 24,
  },
  modalActions: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  discardButton: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    alignItems: 'center',
  },
  discardButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#8B1538',
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
  },
});

export default AILessonNotesScreen;
