"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { EquipmentItem, SessionEntry } from './types';

// ── Storage keys ──
const STORAGE_KEYS = {
  AUTH: 'stt_auth',
  ONBOARDED: 'stt_onboarded',
  THEME: 'stt_theme',
  PROFILE: 'stt_profile',
  EQUIPMENT: 'stt_equipment',
  SESSIONS: 'stt_sessions',
} as const;

// ── Helpers ──
function loadJSON<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key: string, value: unknown) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(value));
}

// ── Types ──
export interface UserProfile {
  name: string;
  age: string;
  experience: string;
  nickname?: string;
  hand?: 'left' | 'right';
  skill?: string;
}

export interface AppBackupData {
  version: 1;
  exportedAt: string;
  profile: UserProfile;
  equipment: EquipmentItem[];
  sessions: SessionEntry[];
}

interface AppState {
  // Auth
  isLoggedIn: boolean;
  isOnboarded: boolean;
  isHydrated: boolean;
  login: () => void;
  completeOnboarding: (profile: Partial<UserProfile>) => void;

  // Theme
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;

  // Profile
  userProfile: UserProfile;
  setUserProfile: (profile: UserProfile) => void;

  // Data
  equipment: EquipmentItem[];
  sessions: SessionEntry[];
  addEquipment: (item: Omit<EquipmentItem, 'id'>) => void;
  updateEquipment: (id: string, item: Omit<EquipmentItem, 'id'>) => void;
  deleteEquipment: (id: string) => void;
  addSession: (session: Omit<SessionEntry, 'id'>) => void;
  updateSession: (id: string, session: Omit<SessionEntry, 'id'>) => void;
  deleteSession: (id: string) => void;
  exportData: () => AppBackupData;
  importData: (data: AppBackupData) => void;

  // Logout
  logout: () => void;
  resetAll: () => void;
}

const DEFAULT_PROFILE: UserProfile = { name: 'Người chơi', age: '', experience: '' };

const AppContext = createContext<AppState | undefined>(undefined);

function createId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

export function AppProvider({ children }: { children: ReactNode }) {
  // Hydration flag — prevents rendering route guards before localStorage is read
  const [isHydrated, setIsHydrated] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [theme, setThemeState] = useState<'light' | 'dark'>('light');
  const [userProfile, setUserProfileState] = useState<UserProfile>(DEFAULT_PROFILE);
  const [equipment, setEquipment] = useState<EquipmentItem[]>([]);
  const [sessions, setSessions] = useState<SessionEntry[]>([]);

  // ── Hydrate from localStorage on mount ──
  useEffect(() => {
    setIsLoggedIn(loadJSON(STORAGE_KEYS.AUTH, false));
    setIsOnboarded(loadJSON(STORAGE_KEYS.ONBOARDED, false));
    setThemeState(loadJSON(STORAGE_KEYS.THEME, 'light'));
    setUserProfileState(loadJSON(STORAGE_KEYS.PROFILE, DEFAULT_PROFILE));
    setEquipment(loadJSON(STORAGE_KEYS.EQUIPMENT, []));
    setSessions(loadJSON(STORAGE_KEYS.SESSIONS, []));
    setIsHydrated(true);
  }, []);

  // ── Persist on change ──
  useEffect(() => { if (isHydrated) saveJSON(STORAGE_KEYS.AUTH, isLoggedIn); }, [isLoggedIn, isHydrated]);
  useEffect(() => { if (isHydrated) saveJSON(STORAGE_KEYS.ONBOARDED, isOnboarded); }, [isOnboarded, isHydrated]);
  useEffect(() => { if (isHydrated) saveJSON(STORAGE_KEYS.THEME, theme); }, [theme, isHydrated]);
  useEffect(() => { if (isHydrated) saveJSON(STORAGE_KEYS.PROFILE, userProfile); }, [userProfile, isHydrated]);
  useEffect(() => { if (isHydrated) saveJSON(STORAGE_KEYS.EQUIPMENT, equipment); }, [equipment, isHydrated]);
  useEffect(() => { if (isHydrated) saveJSON(STORAGE_KEYS.SESSIONS, sessions); }, [sessions, isHydrated]);

  // ── Theme class toggle ──
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // ── Actions ──
  const login = useCallback(() => {
    setIsLoggedIn(true);
  }, []);

  const completeOnboarding = useCallback((profile: Partial<UserProfile>) => {
    setUserProfileState(prev => {
      const updated = { ...prev, ...profile };
      if (profile.nickname) updated.name = profile.nickname;
      return updated;
    });
    setIsOnboarded(true);
  }, []);

  const setTheme = useCallback((t: 'light' | 'dark') => {
    setThemeState(t);
  }, []);

  const setUserProfile = useCallback((profile: UserProfile) => {
    setUserProfileState(profile);
  }, []);

  const addEquipment = useCallback((item: Omit<EquipmentItem, 'id'>) => {
    const newItem: EquipmentItem = {
      ...item,
      id: createId(),
    };
    setEquipment(prev => [...prev, newItem]);
  }, []);

  const updateEquipment = useCallback((id: string, item: Omit<EquipmentItem, 'id'>) => {
    setEquipment(prev => prev.map(eq => eq.id === id ? { ...item, id } : eq));
  }, []);

  const deleteEquipment = useCallback((id: string) => {
    setEquipment(prev => prev.filter(eq => eq.id !== id));
  }, []);

  const addSession = useCallback((session: Omit<SessionEntry, 'id'>) => {
    const newSession: SessionEntry = {
      ...session,
      id: createId(),
    };
    setSessions(prev => [...prev, newSession]);
  }, []);

  const updateSession = useCallback((id: string, session: Omit<SessionEntry, 'id'>) => {
    setSessions(prev => prev.map(s => s.id === id ? { ...session, id } : s));
  }, []);

  const deleteSession = useCallback((id: string) => {
    setSessions(prev => prev.filter(s => s.id !== id));
  }, []);

  const exportData = useCallback((): AppBackupData => ({
    version: 1,
    exportedAt: new Date().toISOString(),
    profile: userProfile,
    equipment,
    sessions,
  }), [equipment, sessions, userProfile]);

  const importData = useCallback((data: AppBackupData) => {
    if (data.version !== 1 || !Array.isArray(data.equipment) || !Array.isArray(data.sessions)) {
      throw new Error('Invalid backup file');
    }
    setUserProfileState({ ...DEFAULT_PROFILE, ...data.profile });
    setEquipment(data.equipment);
    setSessions(data.sessions);
    setIsLoggedIn(true);
    setIsOnboarded(true);
  }, []);

  const logout = useCallback(() => {
    setIsLoggedIn(false);
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(false));
    }
  }, []);

  const resetAll = useCallback(() => {
    setIsLoggedIn(false);
    setIsOnboarded(false);
    setEquipment([]);
    setSessions([]);
    setUserProfileState(DEFAULT_PROFILE);
    setThemeState('light');
    if (typeof window !== 'undefined') {
      Object.values(STORAGE_KEYS).forEach(k => localStorage.removeItem(k));
      sessionStorage.clear();
    }
  }, []);

  return (
    <AppContext.Provider value={{
      isLoggedIn, isOnboarded, isHydrated,
      login, completeOnboarding,
      theme, setTheme,
      userProfile, setUserProfile,
      equipment, sessions,
      addEquipment, updateEquipment, deleteEquipment,
      addSession, updateSession, deleteSession,
      exportData, importData,
      logout, resetAll
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
