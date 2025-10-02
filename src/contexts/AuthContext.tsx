import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'learner' | 'mentor' | 'performer';
  avatar?: string;
  joinedDate: string;
  preferences?: {
    danceForm?: string;
    level?: string;
    goals?: string[];
  };
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role?: string) => Promise<boolean>;
  register: (userData: Partial<User> & { password: string }) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  updateProfile: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user database
const mockUsers: Record<string, User & { password: string }> = {
  'demo@learner.com': {
    id: '1',
    name: 'Demo Learner',
    email: 'demo@learner.com',
    password: 'demo123',
    role: 'learner',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    joinedDate: '2024-01-15',
    preferences: {
      danceForm: 'bharatanatyam',
      level: 'beginner',
      goals: ['Learn basic mudras', 'Improve flexibility']
    }
  },
  'demo@mentor.com': {
    id: '2',
    name: 'Demo Mentor',
    email: 'demo@mentor.com',
    password: 'demo123',
    role: 'mentor',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    joinedDate: '2023-06-10',
    preferences: {
      danceForm: 'kathak',
      level: 'expert'
    }
  },
  'demo@performer.com': {
    id: '3',
    name: 'Demo Performer',
    email: 'demo@performer.com',
    password: 'demo123',
    role: 'performer',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    joinedDate: '2023-12-01',
    preferences: {
      danceForm: 'odissi',
      level: 'advanced'
    }
  }
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('mudra_guru_user');
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        setUser(userData);
      } catch (error) {
        console.error('Error parsing stored user data:', error);
        localStorage.removeItem('mudra_guru_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string, role?: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser = mockUsers[email.toLowerCase()];
    
    if (mockUser && mockUser.password === password) {
      if (role && mockUser.role !== role) {
        setIsLoading(false);
        return false; // Wrong role
      }
      
      const { password: _, ...userWithoutPassword } = mockUser;
      setUser(userWithoutPassword);
      localStorage.setItem('mudra_guru_user', JSON.stringify(userWithoutPassword));
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  };

  const register = async (userData: Partial<User> & { password: string }): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    // Check if user already exists
    if (mockUsers[userData.email!.toLowerCase()]) {
      setIsLoading(false);
      return false;
    }
    
    // Create new user
    const newUser: User = {
      id: Date.now().toString(),
      name: userData.name || 'New User',
      email: userData.email!,
      role: userData.role || 'learner',
      avatar: userData.avatar,
      joinedDate: new Date().toISOString().split('T')[0],
      preferences: userData.preferences
    };
    
    // Store in mock database
    mockUsers[userData.email!.toLowerCase()] = { ...newUser, password: userData.password };
    
    // Set as current user
    setUser(newUser);
    localStorage.setItem('mudra_guru_user', JSON.stringify(newUser));
    
    setIsLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mudra_guru_user');
  };

  const updateProfile = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      localStorage.setItem('mudra_guru_user', JSON.stringify(updatedUser));
      
      // Update mock database
      if (mockUsers[user.email.toLowerCase()]) {
        mockUsers[user.email.toLowerCase()] = { 
          ...mockUsers[user.email.toLowerCase()], 
          ...updates 
        };
      }
    }
  };

  const value: AuthContextType = {
    user,
    login,
    register,
    logout,
    isLoading,
    updateProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
