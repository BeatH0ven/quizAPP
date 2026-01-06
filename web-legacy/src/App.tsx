import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db, DEMO_MODE } from './lib/firebase';
import { useAuthStore } from './store/useAuthStore';
import { AuthPage } from './pages/AuthPage';
import { HomePage } from './pages/Home';
import { QuizPage } from './pages/Quiz';
import { ResultsPage } from './pages/Results';
import { LeaderboardPage } from './pages/Leaderboard';
import { ProfilePage } from './pages/Profile';
import { SettingsPage } from './pages/Settings';
import { Loader2, AlertTriangle } from 'lucide-react';
import { User } from './types';

function App() {
  const { user, loading, setUser, setLoading } = useAuthStore();

  useEffect(() => {
    if (DEMO_MODE) {
      // Simulate login for demo
      setTimeout(() => {
        setUser({
          uid: 'demo-user',
          email: 'demo@example.com',
          username: 'Demo Player',
          totalXP: 1250,
          level: 3,
          coins: 500,
          currentStreak: 2,
          bestStreak: 5,
          createdAt: new Date(),
          lastActive: new Date(),
          preferences: {
            theme: 'light',
            soundEnabled: true,
            musicEnabled: true,
            language: 'en'
          }
        } as User);
        setLoading(false);
      }, 1000);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (firebaseUser) {
          // Fetch user data from Firestore
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          if (userDoc.exists()) {
            setUser(userDoc.data() as User);
          } else {
            // Handle case where auth exists but firestore doc doesn't (shouldn't happen with correct flow)
            console.error('User document not found');
            setUser(null);
          }
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [setUser, setLoading]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <Router>
      {DEMO_MODE && (
        <div className="bg-yellow-500 text-white px-4 py-1 text-xs font-bold text-center flex items-center justify-center gap-2">
          <AlertTriangle className="w-3 h-3" />
          DEMO MODE - Firebase Not Configured
        </div>
      )}
      <Routes>
        <Route path="/auth" element={!user ? <AuthPage /> : <Navigate to="/" />} />
        
        <Route path="/" element={user ? <HomePage /> : <Navigate to="/auth" />} />
        <Route path="/quiz/:category/:difficulty" element={user ? <QuizPage /> : <Navigate to="/auth" />} />
        <Route path="/results" element={user ? <ResultsPage /> : <Navigate to="/auth" />} />
        <Route path="/leaderboard" element={user ? <LeaderboardPage /> : <Navigate to="/auth" />} />
        <Route path="/profile" element={user ? <ProfilePage /> : <Navigate to="/auth" />} />
        <Route path="/settings" element={user ? <SettingsPage /> : <Navigate to="/auth" />} />
        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
