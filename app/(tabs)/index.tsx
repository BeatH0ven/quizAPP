import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../src/store/useAuthStore';
import { StatsBar } from '../../src/components/home/StatsBar';
import { Brain, Lightbulb, Palette, Sparkles } from 'lucide-react-native';

export default function HomeScreen() {
  const { user } = useAuthStore();
  const router = useRouter();

  const categories = [
    {
      id: 'logic',
      title: 'Logic',
      icon: Brain,
      color: 'bg-blue-500',
      description: 'Test your reasoning skills'
    },
    {
      id: 'creativity',
      title: 'Creativity',
      icon: Palette,
      color: 'bg-purple-500',
      description: 'Unleash your imagination'
    },
    {
      id: 'general_knowledge',
      title: 'Knowledge',
      icon: Lightbulb,
      color: 'bg-emerald-500',
      description: 'Challenge your understanding'
    },
    {
      id: 'bright_ideas',
      title: 'Bright Ideas',
      icon: Sparkles,
      color: 'bg-orange-500',
      description: 'Quick thinking solutions'
    }
  ];

  const handleCategoryPress = (categoryId: string) => {
    router.push({
      pathname: '/quiz/[id]',
      params: { id: 'new', category: categoryId, difficulty: 'medium' }
    });
  };

  return (
    <ScrollView className="flex-1 bg-gray-50" contentContainerStyle={{ padding: 16 }}>
      {/* Header */}
      <View className="flex-row justify-between items-center mb-6 mt-10">
        <View>
          <Text className="text-2xl font-bold text-gray-900">
            Hi, {user?.username || 'Player'}! 👋
          </Text>
          <Text className="text-gray-500 text-sm">Let's learn something new today</Text>
        </View>
        <View className="w-10 h-10 bg-blue-600 rounded-full items-center justify-center">
          <Text className="text-white font-bold text-lg">
            {user?.username?.charAt(0).toUpperCase()}
          </Text>
        </View>
      </View>

      {/* Stats */}
      <View className="mb-6">
        <StatsBar />
      </View>

      {/* Categories */}
      <View>
        <Text className="text-lg font-bold text-gray-900 mb-4">Categories</Text>
        <View className="flex-row flex-wrap justify-between">
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              className="w-[48%] bg-white rounded-xl p-4 mb-4 shadow-sm border border-gray-100"
              onPress={() => handleCategoryPress(cat.id)}
            >
              <View className={`${cat.color} w-10 h-10 rounded-full items-center justify-center mb-3`}>
                <cat.icon color="white" size={20} />
              </View>
              <Text className="font-bold text-gray-900 mb-1">{cat.title}</Text>
              <Text className="text-xs text-gray-500">{cat.description}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
