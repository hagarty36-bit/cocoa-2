
export type Role = 'Admin' | 'Staff';

export interface User {
  id: string;
  name: string;
  role: Role;
  pin: string;
}

export interface OperationalTargets {
  dailyRevenue: number;
  shotTimeMin: number;
  shotTimeMax: number;
  wasteLimit: number;
}

export interface Task {
  id: string;
  name: string;
  detail: string;
  period: 'Open' | 'Mid' | 'Close';
  frequency: 'Daily' | 'Weekly';
  dayOfWeek?: string;
}

export interface TaskLog {
  id: string;
  taskId: string;
  date: string;
  completedAt: string;
  completedBy: string;
}

export interface DialInLog {
  id: string;
  timestamp: string;
  coffeeType: 'House' | 'Decaf';
  dose: number;
  time: number;
  outcome: 'Good' | 'Adjusting' | 'Improved';
  notes: string;
  staffName: string;
}

export interface Recipe {
  id: string;
  name: string;
  category: string;
  ingredients: string[];
  method: string;
  image: string;
  allergens: string[];
}

export interface WastageLog {
  id: string;
  date: string;
  item: string;
  quantity: number;
  unit: string;
  reason: string;
  loggedBy: string;
}

export interface ManagerReport {
  id: string;
  date: string;
  takings: number;
  maintenanceNotes: string;
  wasteNotes: string;
  staffNotes: string;
}
