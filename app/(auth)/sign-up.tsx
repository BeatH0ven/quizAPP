import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../../src/lib/firebase';
import { createUserProfile } from '../../src/services/userService';
import { useAuthStore } from '../../src/store/useAuthStore';

export default function SignUpScreen() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { setLoading: setAuthLoading } = useAuthStore();

  const handleSignUp = async () => {
    if (!username || !email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    setAuthLoading(true);
    try {
      // 1. Create Auth User
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // 2. Update Profile Display Name
      await updateProfile(userCredential.user, {
        displayName: username
      });

      // 3. Create Firestore Document
      const newUser = {
        uid: userCredential.user.uid,
        email: email,
        username: username,
        totalXP: 0,
        level: 1,
        coins: 100, // Welcome bonus
        currentStreak: 0,
        bestStreak: 0,
        achievements: []
      };

      await createUserProfile(newUser);
      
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
        <View className="w-20 h-20 bg-purple-600 rounded-2xl items-center justify-center mb-4 transform -rotate-3">
          <Text className="text-white text-4xl font-bold">Q</Text>
        </View>
        <Text className="text-3xl font-bold text-gray-900">Create Account</Text>
        <Text className="text-gray-500 mt-2">Join the challenge today!</Text>
      </View>

      <View className="space-y-4">
        <View>
          <Text className="text-gray-700 font-medium mb-2">Username</Text>
          <TextInput
            className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-gray-900"
            placeholder="Choose a username"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />
        </View>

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
            placeholder="Choose a password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        <TouchableOpacity
          onPress={handleSignUp}
          disabled={loading}
          className={`w-full bg-purple-600 p-4 rounded-xl items-center mt-4 ${loading ? 'opacity-70' : ''}`}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-bold text-lg">Create Account</Text>
          )}
        </TouchableOpacity>

        <View className="flex-row justify-center mt-6">
          <Text className="text-gray-600">Already have an account? </Text>
          <Link href="/(auth)/sign-in" asChild>
            <TouchableOpacity>
              <Text className="text-purple-600 font-bold">Sign In</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>
    </View>
  );
}
