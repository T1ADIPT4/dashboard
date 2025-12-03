import React from 'react';

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  type?: 'text' | 'component';
  content?: React.ReactNode;
}

export enum AppState {
  LOADING = 'LOADING',
  ONBOARDING = 'ONBOARDING',
  DASHBOARD = 'DASHBOARD'
}

export enum DashboardView {
  HOME = 'HOME',
  CHAT = 'CHAT',
  MINING = 'MINING',
  PORTFOLIO = 'PORTFOLIO',
  GENESIS = 'GENESIS',
  PRIVILEGE = 'PRIVILEGE',
  DEFI = 'DEFI',
  GOVERNANCE = 'GOVERNANCE',
  GIFT = 'GIFT',
  BRIDGE = 'BRIDGE'
}

export type Language = 'en' | 'th';

export type NavAction = 'mint' | 'journey' | 'vote' | 'wallet';