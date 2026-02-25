
export enum PetSpecies {
  DOG = '狗',
  CAT = '猫',
  OTHER = '其他'
}

export enum PetGender {
  MALE = '公',
  FEMALE = '母'
}

export interface User {
  id: string;
  nickname: string;
  email: string;
  password?: string;
  role: 'user' | 'admin';
  avatar?: string;
  joinDate: string;
  favorites: string[];
}

export interface CenterInfo {
  phone: string;
  email: string;
  address: string;
  hours: string;
  announcement?: string;
}

export interface Pet {
  id: string;
  name: string;
  species: PetSpecies;
  breed: string;
  age: string;
  gender: PetGender;
  description: string;
  image: string;
  tags: string[];
  healthStatus: string;
  arrivalDate: string;
  status: 'available' | 'pending' | 'adopted';
}

export interface AdoptionApplication {
  id: string;
  userId: string;
  petId: string;
  petName: string;
  applicantName: string;
  contact: string;
  address: string;
  reason: string;
  date: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface Consultation {
  id: string;
  userId: string;
  petId: string;
  petName: string;
  name: string;
  contact: string;
  email: string;
  message: string;
  reply?: string; // 新增：管理员回复内容
  date: string;
  status: 'new' | 'replied';
}

export interface MatchingResult {
  recommendedPetIds: string[];
  reasoning: string;
}

export type PaymentMethod = 'wechat' | 'alipay' | 'cash';

export interface Donation {
  id: string;
  donorName: string;
  amount: number;
  date: string;
  message?: string;
  isAnonymous: boolean;
  status: 'pending' | 'verified';
  paymentMethod: PaymentMethod;
}

export interface Product {
  id: string;
  name: string;
  category: 'food' | 'toy' | 'accessory' | 'other';
  price: number;
  description: string;
  image: string;
  stock: number;
  uploaderId: string;
  uploaderName: string;
  uploadDate: string;
}

export interface ExpenseRecord {
  id: string;
  category: 'food' | 'medical' | 'shelter' | 'other';
  amount: number;
  description: string;
  date: string;
  paymentMethod: PaymentMethod;
}
