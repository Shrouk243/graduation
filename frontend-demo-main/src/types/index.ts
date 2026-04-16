import type { TranslationKey } from "../lib/translations";

export type Language = "EN" | "AR";
export type ThemeMode = "light" | "dark";
export type { TranslationKey };

export interface ThemeColors {
  pageBg: string;
  cardBg: string;
  sidebarBg: string;
  border: string;
  borderLight: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  navActive: string;
  navActiveBg: string;
  navInactive: string;
  headerBg: string;
  accentBlue: string;
  divider: string;
  inputBg: string;
  rowHover: string;
}

export interface AppContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  colors: ThemeColors;
  language: Language;
  setLanguage: (lang: Language) => void;
  isRTL: boolean;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  t: (key: TranslationKey) => string;
}

export interface VitalReading {
  date: string;
  time: string;
  bp: string;
  hr: string;
  spo2: string;
  glucose: string;
  status: "normal" | "elevated" | "critical";
}

export interface VitalCardData {
  label: string;
  value: string;
  unit: string;
  trend: string;
  trendDir: "up" | "down" | "flat";
  status: string;
  statusColor: string;
  statusBg: string;
  accentColor: string;
  spark: Array<{ x: number; y: number }>;
  linkTo: string;
}

export interface AnalysisCard {
  title: string;
  level: string;
  levelColor: string;
  levelBg: string;
  pct: number;
  pctColor: string;
  icon: React.ReactNode;
  insights: string[];
}

export interface AlertItem {
  severity: "critical" | "elevated" | "normal" | "info";
  title: string;
  body: string;
  meta: string;
  time: string;
  unread: boolean;
  action?: string;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  bloodType: string;
  age: number;
  height: number;
  weight: number;
  healthScore: number;
  daysActive: number;
  alertsThisMonth: number;
  primaryDoctor: string;
  dateOfBirth: string;
  conditions: Array<{ label: string; color: string; bg: string }>;
}

export interface NavItem {
  id: string;
  labelKey: TranslationKey;
  path: string;
  icon: React.ReactNode;
}

export interface VitalItem {
  labelKey: TranslationKey;
  path: string;
  color: string;
}
