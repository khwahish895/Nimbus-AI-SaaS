export enum UserPlan {
  FREE = 'free',
  PRO = 'pro',
}

export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  photoURL: string;
  plan: UserPlan;
  credits: number;
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
  createdAt: string;
}

export interface AIRequest {
  id: string;
  userId: string;
  toolId: string;
  prompt: string;
  output: string;
  creditCost: number;
  createdAt: string;
}

export enum TransactionType {
  PURCHASE = 'purchase',
  USAGE = 'usage',
  BONUS = 'bonus',
}

export interface Transaction {
  id: string;
  userId: string;
  amount: number;
  type: TransactionType;
  description: string;
  createdAt: string;
}

export interface AITool {
  id: string;
  name: string;
  description: string;
  iconName: string;
  promptTemplate: string;
  creditCost: number;
  category: 'text' | 'content' | 'code' | 'marketing';
}
