import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import axios from 'axios';

const AITeachingAssistantScreen = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AI Teaching Assistant. Ask me anything about:\n\n- Teaching strategies\n- Classroom management\n- Lesson planning tips\n- Student engagement\n- Assessment methods\n- Educational guidance\n\nHow can I help you today?",
      isAI: true,
      timestamp: new Date(),
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollViewRef = useRef();

  const quickPrompts = [
    "How do I manage a noisy classroom?",
    "Tips for engaging students",
    "How to differentiate instruction?",
    "Dealing with difficult students",
    "Creating effective assessments",
    "Time management strategies",
  ];

  const generateAIResponse = async (question) => {
    const prompt = `You are an expert teaching assistant helping teachers. Answer this question with practical, actionable advice:

Question: ${question}

Provide a helpful, concise response (2-3 paragraphs) with specific strategies teachers can use immediately.`;

    try {
      const response = await axios.post(
        'https://api-inference.huggingface.co/models/meta-llama/Llama-3.2-3B-Instruct',
        {
          inputs: prompt,
          parameters: {
            max_new_tokens: 500,
            temperature: 0.7,
            top_p: 0.9,
            return_full_text: false,
          },
          options: {
            wait_for_model: true,
          }
        },
        {
          headers: {'Content-Type': 'application/json'},
          timeout: 60000,
        }
      );

      if (response.data?.[0]?.generated_text) {
        return response.data[0].generated_text.trim();
      }
    } catch (error) {
      console.log('AI Error:', error.message);
    }

    return generateTemplateResponse(question);
  };

  const generateTemplateResponse = (question) => {
    const lowerQ = question.toLowerCase();
    
    if (lowerQ.includes('classroom management') || lowerQ.includes('noisy') || lowerQ.includes('behavior')) {
      return `Here are effective classroom management strategies:

**Establish Clear Expectations:**
- Set clear rules on day one and be consistent
- Use positive reinforcement for good behavior
- Create a visual behavior chart
- Have a quiet signal (bell, hand raise, countdown)

**Proactive Strategies:**
- Arrange seating strategically
- Keep lessons engaging and well-paced
- Use proximity - walk around the room
- Give students responsibilities
- Build positive relationships with all students

**Quick Tips:**
- Address issues immediately but calmly
- Use non-verbal cues (eye contact, gestures)
- Praise publicly, correct privately
- Stay calm and consistent`;
    }
    
    if (lowerQ.includes('engage') || lowerQ.includes('participation') || lowerQ.includes('interest')) {
      return `Strategies to boost student engagement:

**Active Learning Techniques:**
- Think-Pair-Share discussions
- Hands-on activities and experiments
- Group projects and collaboration
- Technology integration (apps, videos)
- Gamification and competitions

**Make It Relevant:**
- Connect lessons to real life
- Use current events and examples
- Let students share personal experiences
- Give choices in assignments
- Incorporate student interests

**Engagement Boosters:**
- Start with a hook (question, video, demo)
- Break lessons into 10-15 min segments
- Use movement and interactive activities
- Provide immediate feedback
- Celebrate successes`;
    }
    
    if (lowerQ.includes('differentiat') || lowerQ.includes('different level') || lowerQ.includes('mixed ability')) {
      return `Differentiation strategies for mixed-ability classrooms:

**Differentiate Content:**
- Provide texts at different reading levels
- Offer choice in research topics
- Use tiered assignments (basic/medium/advanced)
- Pre-teach concepts to struggling students
- Extension activities for fast finishers

**Differentiate Process:**
- Flexible grouping (ability, interest, mixed)
- Learning centers with varied activities
- Technology tools for practice
- Visual, auditory, and kinesthetic options
- Scaffold support gradually

**Practical Tips:**
- Know your students' strengths and needs
- Use formative assessment regularly
- Provide anchor activities
- Allow different demonstration methods
- Conference with students individually`;
    }
    
    if (lowerQ.includes('difficult') || lowerQ.includes('challenging') || lowerQ.includes('problem student')) {
      return `Handling challenging student behaviors:

**Build Relationships First:**
- Learn about their interests and lives
- Show you care beyond academics
- Find something to praise daily
- Have private conversations
- Be patient and consistent

**Intervention Strategies:**
- Identify triggers and patterns
- Create a behavior plan together
- Offer choices when possible
- Use cool-down strategies
- Connect with parents/guardians

**Important Reminders:**
- Don't take it personally
- Stay calm and professional
- Focus on the behavior, not the child
- Involve support staff when needed
- Document incidents
- Celebrate small improvements`;
    }
    
    if (lowerQ.includes('assessment') || lowerQ.includes('test') || lowerQ.includes('grading')) {
      return `Creating effective assessments:

**Types of Assessment:**
- Formative: Exit tickets, quick checks, observations
- Summative: Tests, projects, presentations
- Peer assessment: Student feedback
- Self-assessment: Reflection journals
- Performance-based: Demonstrations, portfolios

**Best Practices:**
- Align with learning objectives
- Use varied formats (MC, short answer, essay)
- Provide clear rubrics
- Give timely, specific feedback
- Allow retakes/revisions when appropriate

**Assessment Tips:**
- Start with end goals in mind
- Mix low and high-stakes assessments
- Check for understanding frequently
- Use data to inform instruction
- Make expectations transparent`;
    }
    
    if (lowerQ.includes('time') || lowerQ.includes('planning') || lowerQ.includes('organize')) {
      return `Time management and organization strategies:

**Planning Strategies:**
- Plan weekly lessons on weekends
- Use templates for common activities
- Batch similar tasks together
- Prep materials the night before
- Keep a running list of ideas

**Classroom Organization:**
- Label everything clearly
- Create efficient systems for papers
- Use color coding
- Keep frequently used items accessible
- Train students in routines

**Time-Savers:**
- Use digital tools (Google Classroom)
- Reuse and adapt previous materials
- Set boundaries (work hours)
- Ask for help when needed
- Focus on high-impact activities
- Build in buffer time`;
    }
    
    return `That's a great question! Here are some general teaching tips:

**Effective Teaching Strategies:**
- Know your students - build relationships
- Set clear learning objectives
- Use varied instructional methods
- Provide regular feedback
- Create a positive learning environment

**Professional Growth:**
- Collaborate with colleagues
- Reflect on your practice regularly
- Try new strategies
- Attend professional development
- Stay patient with yourself

**Remember:**
- Every teacher's journey is unique
- Focus on progress, not perfection
- Your impact extends beyond academics
- Self-care is essential
- Ask for help when you need it

Would you like more specific advice on any aspect of teaching?`;
  };

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: inputText.trim(),
      isAI: false,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({animated: true});
    }, 100);

    try {
      const aiResponse = await generateAIResponse(userMessage.text);
      
      const aiMessage = {
        id: messages.length + 2,
        text: aiResponse,
        isAI: true,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error:', error);
      Alert.alert('Error', 'Failed to get response. Please try again.');
    } finally {
      setIsTyping(false);
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({animated: true});
      }, 100);
    }
  };

  const handleQuickPrompt = (prompt) => {
    setInputText(prompt);
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}>
      <StatusBar backgroundColor="#8B1538" barStyle="light-content" />
      
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Icon name="robot" size={30} color="#FFF" />
          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>AI Teaching Assistant</Text>
            <Text style={styles.headerSubtitle}>Get instant teaching help</Text>
          </View>
        </View>
      </View>

      <ScrollView
        ref={scrollViewRef}
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}
        onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({animated: true})}>
        
        {messages.map((message) => (
          <View
            key={message.id}
            style={[
              styles.messageBubble,
              message.isAI ? styles.aiMessage : styles.userMessage,
            ]}>
            {message.isAI && (
              <Icon name="robot" size={20} color="#8B1538" style={styles.messageIcon} />
            )}
            <Text style={[
              styles.messageText,
              message.isAI ? styles.aiMessageText : styles.userMessageText,
            ]}>
              {message.text}
            </Text>
          </View>
        ))}

        {isTyping && (
          <View style={[styles.messageBubble, styles.aiMessage]}>
            <Icon name="robot" size={20} color="#8B1538" style={styles.messageIcon} />
            <View style={styles.typingIndicator}>
              <View style={styles.typingDot} />
              <View style={styles.typingDot} />
              <View style={styles.typingDot} />
            </View>
          </View>
        )}
      </ScrollView>

      {messages.length <= 1 && (
        <View style={styles.quickPromptsContainer}>
          <Text style={styles.quickPromptsTitle}>Quick Questions:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {quickPrompts.map((prompt, index) => (
              <TouchableOpacity
                key={index}
                style={styles.quickPromptButton}
                onPress={() => handleQuickPrompt(prompt)}>
                <Text style={styles.quickPromptText}>{prompt}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Ask me anything about teaching..."
          placeholderTextColor="#999"
          value={inputText}
          onChangeText={setInputText}
          multiline
          maxLength={500}
        />
        <TouchableOpacity
          style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
          onPress={handleSend}
          disabled={!inputText.trim() || isTyping}>
          <Icon name="send" size={24} color="#FFF" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#8B1538',
    paddingVertical: 15,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 4,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerText: {
    marginLeft: 15,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#FFB6C6',
    marginTop: 2,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 15,
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  aiMessage: {
    backgroundColor: '#FFF',
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 5,
    elevation: 1,
  },
  userMessage: {
    backgroundColor: '#8B1538',
    alignSelf: 'flex-end',
    borderBottomRightRadius: 5,
  },
  messageIcon: {
    marginRight: 8,
    marginTop: 2,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 22,
    flex: 1,
  },
  aiMessageText: {
    color: '#333',
  },
  userMessageText: {
    color: '#FFF',
  },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 5,
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#8B1538',
    marginHorizontal: 3,
  },
  quickPromptsContainer: {
    padding: 15,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  quickPromptsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 10,
  },
  quickPromptButton: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#8B1538',
  },
  quickPromptText: {
    color: '#8B1538',
    fontSize: 13,
    fontWeight: '500',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    maxHeight: 100,
    fontSize: 15,
    color: '#333',
  },
  sendButton: {
    backgroundColor: '#8B1538',
    width: 45,
    height: 45,
    borderRadius: 22.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  sendButtonDisabled: {
    backgroundColor: '#CCC',
  },
});

export default AITeachingAssistantScreen;
