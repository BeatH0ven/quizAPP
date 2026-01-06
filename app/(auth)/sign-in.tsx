import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator, Image } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../src/lib/firebase';
import { useAuthStore } from '../../src/store/useAuthStore';

export default function SignInScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { setLoading: setAuthLoading } = useAuthStore();

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    setAuthLoading(true); // Prevent layout redirect flicker
    try {
      await signInWithEmailAndPassword(auth, email, password);
      // Layout effect will handle redirect
    } catch (error: any) {
      Alert.alert('Error', error.message);
      setLoading(false);
      setAuthLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-white p-6 justify-center">
      <View className="items-center mb-10">
        <View className="w-20 h-20 bg-blue-600 rounded-2xl items-center justify-center mb-4 transform rotate-3">
          <Text className="text-white text-4xl font-bold">Q</Text>
        </View>
        <Text className="text-3xl font-bold text-gray-900">Welcome Back</Text>
        <Text className="text-gray-500 mt-2">Sign in to continue your streak!</Text>
      </View>

      <View className="space-y-4">
        <View>
          <Text className="text-gray-700 font-medium mb-2">Email</Text>
          <TextInput
            className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-gray-900"
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
        </View>

        <View>
          <Text className="text-gray-700 font-medium mb-2">Password</Text>
          <TextInput
            className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-gray-900"
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        <TouchableOpacity
          onPress={handleSignIn}
          disabled={loading}
          className={`w-full bg-blue-600 p-4 rounded-xl items-center mt-4 ${loading ? 'opacity-70' : ''}`}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-bold text-lg">Sign In</Text>
          )}
        </TouchableOpacity>

        <View className="flex-row justify-center mt-6">
          <Text className="text-gray-600">Don't have an account? </Text>
          <Link href="/(auth)/sign-up" asChild>
            <TouchableOpacity>
              <Text className="text-blue-600 font-bold">Sign Up</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>
    </View>
  );
}
