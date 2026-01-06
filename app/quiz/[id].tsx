import { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator, Alert, SafeAreaView, StatusBar } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { Question, Category, Difficulty } from '../../src/types';
import { fetchQuestions } from '../../src/services/quizService';
import { saveQuizResult } from '../../src/services/userService';
import { useAuthStore } from '../../src/store/useAuthStore';
import { ArrowLeft, Clock, CheckCircle, XCircle, Brain, Lightbulb, Zap, BookOpen } from 'lucide-react-native';
import { Timestamp } from 'firebase/firestore';

// Helper to get icon based on category
const getCategoryIcon = (category: Category, color: string, size: number) => {
  switch (category) {
    case 'logic': return <Brain size={size} color={color} />;
    case 'creativity': return <Lightbulb size={size} color={color} />;
    case 'general_knowledge': return <BookOpen size={size} color={color} />;
    case 'bright_ideas': return <Zap size={size} color={color} />;
    default: return <Brain size={size} color={color} />;
  }
};

// Helper to get color based on category
const getCategoryColor = (category: Category) => {
  switch (category) {
    case 'logic': return '#8B5CF6'; // Violet
    case 'creativity': return '#EC4899'; // Pink
    case 'general_knowledge': return '#3B82F6'; // Blue
    case 'bright_ideas': return '#F59E0B'; // Amber
    default: return '#6B7280'; // Gray
  }
};

export default function QuizScreen() {
  const { category, difficulty } = useLocalSearchParams<{ category: Category; difficulty: Difficulty }>();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isFinished, setIsFinished] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const router = useRouter();
  const { user, updateUser } = useAuthStore();
  
  const themeColor = getCategoryColor(category || 'general_knowledge');

  useEffect(() => {
    loadQuestions();
    return () => stopTimer();
  }, []);

  useEffect(() => {
    if (!loading && !isFinished && !isAnswered) {
      startTimer();
    }
    return () => stopTimer();
  }, [currentQuestionIndex, loading, isFinished, isAnswered]);

  const loadQuestions = async () => {
    try {
      const data = await fetchQuestions(category || 'general_knowledge', difficulty || 'medium');
      setQuestions(data);
    } catch (error) {
      Alert.alert('Error', 'Failed to load questions');
      router.back();
    } finally {
      setLoading(false);
    }
  };

  const startTimer = () => {
    stopTimer();
    setTimeLeft(30); 
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const handleTimeUp = () => {
    stopTimer();
    setIsAnswered(true);
  };

  const handleAnswer = (index: number) => {
    if (isAnswered) return;
    
    stopTimer();
    setSelectedOption(index);
    setIsAnswered(true);

    const currentQuestion = questions[currentQuestionIndex];
    if (index === currentQuestion.correctAnswerIndex) {
      setScore(score + 10);
    }
  };

  const handleNext = async () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setTimeLeft(30);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = async () => {
    setIsFinished(true);
    if (user) {
      // Create result object
      const result = {
        quizId: `${category}-${difficulty}-${Date.now()}`,
        userId: user.uid,
        score,
        totalQuestions: questions.length,
        category: category || 'general_knowledge',
        difficulty: difficulty || 'medium',
        completedAt: Timestamp.now()
      };
      
      // Save result to Firebase (and update user stats)
      await saveQuizResult(user.uid, result);
      
      // Update local user store
      // In a real app, saveQuizResult would return the updated user or we fetch it again
    }
  };

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-50">
        <ActivityIndicator size="large" color={themeColor} />
        <Text className="mt-4 text-gray-500 font-medium">Preparing your challenge...</Text>
      </View>
    );
  }

  if (questions.length === 0) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-50 p-6">
        <Text className="text-xl font-bold text-gray-800 text-center mb-4">No questions found.</Text>
        <TouchableOpacity 
          onPress={() => router.back()}
          className="bg-blue-500 px-6 py-3 rounded-full"
        >
          <Text className="text-white font-bold">Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (isFinished) {
    return (
      <SafeAreaView className="flex-1 bg-white">
         <StatusBar barStyle="dark-content" />
        <View className="flex-1 items-center justify-center p-6">
          <View className="bg-white p-8 rounded-3xl shadow-lg w-full items-center border border-gray-100">
            <Text className="text-3xl font-extrabold text-gray-800 mb-2">Quiz Complete!</Text>
            <Text className="text-gray-500 mb-8 text-lg">Here is how you did</Text>
            
            <View className="w-40 h-40 rounded-full border-8 items-center justify-center mb-8" style={{ borderColor: themeColor }}>
              <Text className="text-5xl font-black text-gray-800">{score}</Text>
              <Text className="text-gray-500 font-bold">POINTS</Text>
            </View>

            <View className="w-full flex-row justify-between mb-8 px-4">
              <View className="items-center">
                <Text className="text-gray-400 font-bold text-xs uppercase">Correct</Text>
                <Text className="text-2xl font-bold text-green-500">{score / 10}</Text>
              </View>
              <View className="items-center">
                <Text className="text-gray-400 font-bold text-xs uppercase">Total</Text>
                <Text className="text-2xl font-bold text-gray-800">{questions.length}</Text>
              </View>
              <View className="items-center">
                <Text className="text-gray-400 font-bold text-xs uppercase">XP Earned</Text>
                <Text className="text-2xl font-bold text-yellow-500">+{score}</Text>
              </View>
            </View>
            
            <TouchableOpacity
              onPress={() => router.replace('/(tabs)')}
              className="w-full py-4 rounded-xl mb-4 shadow-sm"
              style={{ backgroundColor: themeColor }}
            >
              <Text className="text-white text-center font-bold text-lg">Back to Home</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" />
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* Header */}
      <View className="flex-row items-center justify-between px-6 pt-4 pb-4 bg-white shadow-sm z-10">
        <TouchableOpacity 
          onPress={() => {
            Alert.alert('Quit Quiz?', 'Are you sure you want to quit? Your progress will be lost.', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Quit', style: 'destructive', onPress: () => router.back() }
            ]);
          }}
          className="p-2 -ml-2 rounded-full active:bg-gray-100"
        >
          <ArrowLeft size={24} color="#374151" />
        </TouchableOpacity>
        
        <View className="flex-row items-center space-x-2">
          {getCategoryIcon(category || 'general_knowledge', themeColor, 20)}
          <Text className="font-bold text-lg capitalize text-gray-800">
            {category?.replace('_', ' ') || 'Quiz'}
          </Text>
        </View>

        <View className={`flex-row items-center px-3 py-1.5 rounded-full ${timeLeft < 10 ? 'bg-red-100' : 'bg-gray-100'}`}>
          <Clock size={16} color={timeLeft < 10 ? '#EF4444' : '#6B7280'} />
          <Text className={`ml-1.5 font-bold ${timeLeft < 10 ? 'text-red-500' : 'text-gray-600'}`}>
            {timeLeft}s
          </Text>
        </View>
      </View>

      {/* Progress Bar */}
      <View className="h-1.5 w-full bg-gray-200">
        <View 
          className="h-full transition-all duration-300" 
          style={{ 
            width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
            backgroundColor: themeColor
          }} 
        />
      </View>

      <ScrollView className="flex-1 px-6">
        <View className="mt-8 mb-8">
          <Text className="text-gray-400 font-bold mb-2 uppercase tracking-wider">
            Question {currentQuestionIndex + 1} of {questions.length}
          </Text>
          <Text className="text-2xl font-bold text-gray-900 leading-8">
            {currentQuestion.questionText}
          </Text>
        </View>

        <View className="space-y-4">
          {currentQuestion.options.map((option, index) => {
            let buttonStyle = "bg-white border-gray-200";
            let textStyle = "text-gray-700";
            let icon = null;

            if (isAnswered) {
              if (index === currentQuestion.correctAnswerIndex) {
                buttonStyle = "bg-green-50 border-green-500 shadow-sm";
                textStyle = "text-green-700 font-bold";
                icon = <CheckCircle size={20} color="#22C55E" />;
              } else if (index === selectedOption) {
                buttonStyle = "bg-red-50 border-red-500 shadow-sm";
                textStyle = "text-red-700 font-bold";
                icon = <XCircle size={20} color="#EF4444" />;
              } else {
                buttonStyle = "bg-gray-50 border-gray-100 opacity-50";
              }
            } else if (selectedOption === index) {
               buttonStyle = "bg-blue-50 border-blue-500";
            }

            return (
              <TouchableOpacity
                key={index}
                disabled={isAnswered}
                onPress={() => handleAnswer(index)}
                className={`flex-row items-center justify-between p-5 rounded-2xl border-2 ${buttonStyle} active:scale-[0.98] transition-all`}
                style={
                  // Add subtle shadow only to unanswered interactive cards
                  !isAnswered ? {
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.05,
                    shadowRadius: 3,
                    elevation: 2,
                  } : {}
                }
              >
                <Text className={`flex-1 text-lg font-medium ${textStyle}`}>
                  {option}
                </Text>
                {icon}
              </TouchableOpacity>
            );
          })}
        </View>
        
        {/* Explanation / Next Button Area */}
        {isAnswered && (
          <View className="mt-8 mb-8">
            <View className="bg-blue-50 p-4 rounded-xl mb-6">
              <View className="flex-row items-center mb-2">
                <Lightbulb size={20} color="#3B82F6" />
                <Text className="font-bold text-blue-700 ml-2">Did you know?</Text>
              </View>
              <Text className="text-blue-800 leading-5">
                {currentQuestion.explanation}
              </Text>
            </View>

            <TouchableOpacity
              onPress={handleNext}
              className="w-full py-4 rounded-xl shadow-md active:opacity-90"
              style={{ backgroundColor: themeColor }}
            >
              <Text className="text-white text-center font-bold text-lg">
                {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
