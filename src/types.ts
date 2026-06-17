/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Mantra {
  id: string;
  name: string;
  translation: string;
  category: 'ALL' | 'SHAIVA' | 'VAISHNAVA' | 'CUSTOM';
  repetitions: number; // Lifetime repetitions for this specific mantra
  isCustom?: boolean;
}

export interface PracticeDay {
  dayName: string; // "Mon", "Tue", etc.
  count: number;
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  isUnlocked: boolean;
  unlockedDate?: string;
}

export interface BLEDeviceState {
  isConnected: boolean;
  deviceName: string;
  batteryLevel: number;
}
