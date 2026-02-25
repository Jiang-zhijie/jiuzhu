
import { Pet, PetSpecies, PetGender, Donation, ExpenseRecord, CenterInfo, Product } from './types';

export const INITIAL_CENTER_INFO: CenterInfo = {
  phone: '400-123-4567',
  email: 'contact@warmhome.org',
  address: '上海市徐汇区爱心路520号',
  hours: '9:00 - 18:00',
  announcement: '欢迎来到温暖家园，每一个小生命都值得被爱。'
};

export const MOCK_PETS: Pet[] = [
  {
    id: '1',
    name: '豆包',
    species: PetSpecies.DOG,
    breed: '柴犬',
    age: '2岁',
    gender: PetGender.MALE,
    description: '性格开朗，非常亲人。它喜欢在草地上奔跑，对小朋友非常友好。',
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80',
    tags: ['活泼', '亲人', '已绝育'],
    healthStatus: '健康，疫苗齐全',
    arrivalDate: '2023-10-15',
    status: 'available'
  },
  {
    id: '2',
    name: '雪球',
    species: PetSpecies.CAT,
    breed: '布偶猫',
    age: '1岁',
    gender: PetGender.FEMALE,
    description: '安静温柔，喜欢待在阳光充足的窗台。它需要一个安静的家庭。',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80',
    tags: ['安静', '粘人', '长毛'],
    healthStatus: '健康，已驱虫',
    arrivalDate: '2023-11-20',
    status: 'available'
  },
  {
    id: '3',
    name: '阿黄',
    species: PetSpecies.DOG,
    breed: '田园犬',
    age: '3岁',
    gender: PetGender.MALE,
    description: '非常忠诚的一只小狗，警觉性高。它经历过流浪，现在希望能有一个稳定的家。',
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80',
    tags: ['忠诚', '聪明', '大耳朵'],
    healthStatus: '健康',
    arrivalDate: '2023-09-01',
    status: 'available'
  }
];

export const MOCK_DONATIONS: Donation[] = [
  { id: 'd1', donorName: '张先生', amount: 200, date: '2024-03-20', message: '给毛孩子们加餐！', isAnonymous: false, status: 'verified', paymentMethod: 'wechat' },
  { id: 'd2', donorName: '匿名人士', amount: 50, date: '2024-03-19', isAnonymous: true, status: 'verified', paymentMethod: 'alipay' },
  { id: 'd3', donorName: '李小姐', amount: 500, date: '2024-03-18', message: '感谢你们的工作。', isAnonymous: false, status: 'verified', paymentMethod: 'wechat' },
  { id: 'd4', donorName: '汪汪队', amount: 100, date: '2024-03-15', isAnonymous: false, status: 'pending', paymentMethod: 'cash' },
];

export const MOCK_EXPENSES: ExpenseRecord[] = [
  { id: 'e1', category: 'food', amount: 1200, description: '采购三月份天然狗粮与猫粮', date: '2024-03-05', paymentMethod: 'wechat' },
  { id: 'e2', category: 'medical', amount: 800, description: '“雪球”的常规体检与疫苗接种', date: '2024-03-10', paymentMethod: 'cash' },
  { id: 'e3', category: 'shelter', amount: 450, description: '中心猫爬架维修与消毒液采购', date: '2024-03-12', paymentMethod: 'alipay' },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: '天然无谷狗粮',
    category: 'food',
    price: 199,
    description: '高蛋白，易消化，适合各种体型成年犬。',
    image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=800&q=80',
    stock: 50,
    uploaderId: 'admin',
    uploaderName: '管理员',
    uploadDate: '2024-03-01'
  },
  {
    id: 'p2',
    name: '互动逗猫棒',
    category: 'toy',
    price: 29,
    description: '耐咬材质，激发猫咪捕猎天性。',
    image: 'https://images.unsplash.com/photo-1545249390-6bdfa286032f?auto=format&fit=crop&w=800&q=80',
    stock: 100,
    uploaderId: 'admin',
    uploaderName: '管理员',
    uploadDate: '2024-03-05'
  }
];
