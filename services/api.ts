import { Pet, Donation, ExpenseRecord, AdoptionApplication, Consultation, User, CenterInfo, Product, PetSpecies, PetGender } from '../types';

// Initial Data
const INITIAL_CENTER_INFO: CenterInfo = {
  phone: '010-8888-9999',
  email: 'contact@warmhome.org',
  address: '北京市朝阳区爱心路100号',
  hours: '周一至周日 9:00 - 18:00',
  announcement: '我们相信每一个生命都值得被温柔以待。作为一家非营利性流浪动物收养机构，我们致力于为无家可归的小生命寻找永远的避风港。'
};

const INITIAL_USERS: User[] = [
  { id: 'ADMIN-01', email: 'admin@warmhome.org', password: 'admin123', nickname: '系统管理员', role: 'admin', joinDate: '2023-01-01', favorites: [] }
];

const INITIAL_PETS: Pet[] = [
  { id: 'PET-01', name: '大黄', species: PetSpecies.DOG, breed: '中华田园犬', age: '3岁', gender: PetGender.MALE, description: '性格温顺，非常忠诚，已经打过疫苗。', image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80', tags: ['活泼', '亲人'], healthStatus: '健康', arrivalDate: '2023-10-15', status: 'available' },
  { id: 'PET-02', name: '咪咪', species: PetSpecies.CAT, breed: '英短蓝猫', age: '1岁', gender: PetGender.FEMALE, description: '有点害羞，但一旦熟悉了就很粘人。', image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80', tags: ['安静', '粘人'], healthStatus: '健康', arrivalDate: '2023-11-02', status: 'available' },
  { id: 'PET-03', name: '雪球', species: PetSpecies.DOG, breed: '萨摩耶', age: '2岁', gender: PetGender.MALE, description: '微笑天使，需要较大的活动空间。', image: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=800&q=80', tags: ['爱叫', '精力充沛'], healthStatus: '健康', arrivalDate: '2023-11-20', status: 'pending' }
];

const INITIAL_PRODUCTS: Product[] = [
  { id: 'PROD-01', name: '高品质猫罐头', category: 'food', price: 15, description: '深海鱼肉，营养丰富。', image: 'https://images.unsplash.com/photo-1589924691106-073b19f593ad?auto=format&fit=crop&w=800&q=80', stock: 50, uploaderId: 'ADMIN-01', uploaderName: '系统管理员', uploadDate: '2023-12-01' },
  { id: 'PROD-02', name: '耐咬狗狗玩具', category: 'toy', price: 29, description: '天然橡胶材质，安全无毒。', image: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=800&q=80', stock: 20, uploaderId: 'ADMIN-01', uploaderName: '系统管理员', uploadDate: '2023-12-05' }
];

const INITIAL_DONATIONS: Donation[] = [
  { id: 'DON-01', donorName: '张先生', amount: 500, date: '2023-12-01', paymentMethod: 'wechat', status: 'verified', message: '给狗狗买点好吃的。', isAnonymous: false },
  { id: 'DON-02', donorName: '李女士', amount: 200, date: '2023-12-05', paymentMethod: 'alipay', status: 'pending', message: '支持中心工作。', isAnonymous: true }
];

const INITIAL_EXPENSES: ExpenseRecord[] = [
  { id: 'EXP-01', description: '狗粮采购', amount: 1200, date: '2023-11-25', category: 'food', paymentMethod: 'wechat' },
  { id: 'EXP-02', description: '宠物疫苗', amount: 800, date: '2023-11-28', category: 'medical', paymentMethod: 'alipay' }
];

// Helper to simulate async delay
const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));

// LocalStorage Wrapper
const db = {
  get: <T>(key: string, initial: T): T => {
    const stored = localStorage.getItem(key);
    if (!stored) {
      localStorage.setItem(key, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(stored);
  },
  set: <T>(key: string, value: T) => {
    localStorage.setItem(key, JSON.stringify(value));
  }
};

export const api = {
  // Center Info
  getCenterInfo: async (): Promise<CenterInfo> => {
    await delay();
    return db.get<CenterInfo>('center_info', INITIAL_CENTER_INFO);
  },
  updateCenterInfo: async (info: CenterInfo): Promise<void> => {
    await delay();
    db.set('center_info', info);
  },

  // Pets
  getPets: async (): Promise<Pet[]> => {
    await delay();
    return db.get<Pet[]>('pets', INITIAL_PETS);
  },
  addPet: async (pet: Pet): Promise<void> => {
    await delay();
    const pets = db.get<Pet[]>('pets', INITIAL_PETS);
    db.set('pets', [pet, ...pets]);
  },
  updatePet: async (pet: Pet): Promise<void> => {
    await delay();
    const pets = db.get<Pet[]>('pets', INITIAL_PETS);
    db.set('pets', pets.map(p => p.id === pet.id ? pet : p));
  },
  deletePet: async (id: string): Promise<void> => {
    await delay();
    const pets = db.get<Pet[]>('pets', INITIAL_PETS);
    db.set('pets', pets.filter(p => p.id !== id));
  },

  // Auth
  login: async (credentials: any): Promise<User> => {
    await delay();
    const users = db.get<User[]>('users', INITIAL_USERS);
    const user = users.find(u => u.email === credentials.email && u.password === credentials.password);
    if (!user) throw new Error('Invalid credentials');
    return user;
  },
  register: async (user: any): Promise<void> => {
    await delay();
    const users = db.get<User[]>('users', INITIAL_USERS);
    if (users.some(u => u.email === user.email)) throw new Error('Email already exists');
    db.set('users', [...users, { ...user, favorites: [] }]);
  },
  getUsers: async (): Promise<User[]> => {
    await delay();
    return db.get<User[]>('users', INITIAL_USERS);
  },

  // Favorites
  addFavorite: async (userId: string, petId: string): Promise<void> => {
    await delay();
    const users = db.get<User[]>('users', INITIAL_USERS);
    const updatedUsers = users.map(user => {
      if (user.id === userId) {
        const favorites = user.favorites || [];
        if (!favorites.includes(petId)) {
          return { ...user, favorites: [...favorites, petId] };
        }
      }
      return user;
    });
    db.set('users', updatedUsers);
  },
  removeFavorite: async (userId: string, petId: string): Promise<void> => {
    await delay();
    const users = db.get<User[]>('users', INITIAL_USERS);
    const updatedUsers = users.map(user => {
      if (user.id === userId) {
        return { ...user, favorites: (user.favorites || []).filter(id => id !== petId) };
      }
      return user;
    });
    db.set('users', updatedUsers);
  },

  // Donations
  getDonations: async (): Promise<Donation[]> => {
    await delay();
    return db.get<Donation[]>('donations', INITIAL_DONATIONS);
  },
  addDonation: async (donation: Donation): Promise<void> => {
    await delay();
    const donations = db.get<Donation[]>('donations', INITIAL_DONATIONS);
    db.set('donations', [donation, ...donations]);
  },
  verifyDonation: async (id: string): Promise<void> => {
    await delay();
    const donations = db.get<Donation[]>('donations', INITIAL_DONATIONS);
    db.set('donations', donations.map(d => d.id === id ? { ...d, status: 'verified' } : d));
  },
  deleteDonation: async (id: string): Promise<void> => {
    await delay();
    const donations = db.get<Donation[]>('donations', INITIAL_DONATIONS);
    db.set('donations', donations.filter(d => d.id !== id));
  },

  // Expenses
  getExpenses: async (): Promise<ExpenseRecord[]> => {
    await delay();
    return db.get<ExpenseRecord[]>('expenses', INITIAL_EXPENSES);
  },
  addExpense: async (expense: ExpenseRecord): Promise<void> => {
    await delay();
    const expenses = db.get<ExpenseRecord[]>('expenses', INITIAL_EXPENSES);
    db.set('expenses', [expense, ...expenses]);
  },
  deleteExpense: async (id: string): Promise<void> => {
    await delay();
    const expenses = db.get<ExpenseRecord[]>('expenses', INITIAL_EXPENSES);
    db.set('expenses', expenses.filter(e => e.id !== id));
  },

  // Applications
  getApplications: async (): Promise<AdoptionApplication[]> => {
    await delay();
    return db.get<AdoptionApplication[]>('applications', []);
  },
  addApplication: async (app: AdoptionApplication): Promise<void> => {
    await delay();
    const apps = db.get<AdoptionApplication[]>('applications', []);
    db.set('applications', [app, ...apps]);
  },
  updateApplicationStatus: async (id: string, status: string): Promise<void> => {
    await delay();
    const apps = db.get<AdoptionApplication[]>('applications', []);
    db.set('applications', apps.map(a => a.id === id ? { ...a, status: status as any } : a));
  },
  deleteApplication: async (id: string): Promise<void> => {
    await delay();
    const apps = db.get<AdoptionApplication[]>('applications', []);
    db.set('applications', apps.filter(a => a.id !== id));
  },

  // Consultations
  getConsultations: async (): Promise<Consultation[]> => {
    await delay();
    return db.get<Consultation[]>('consultations', []);
  },
  addConsultation: async (consult: Consultation): Promise<void> => {
    await delay();
    const consults = db.get<Consultation[]>('consultations', []);
    db.set('consultations', [consult, ...consults]);
  },
  replyConsultation: async (id: string, reply: string): Promise<void> => {
    await delay();
    const consults = db.get<Consultation[]>('consultations', []);
    db.set('consultations', consults.map(c => c.id === id ? { ...c, status: 'replied', reply } : c));
  },
  deleteConsultation: async (id: string): Promise<void> => {
    await delay();
    const consults = db.get<Consultation[]>('consultations', []);
    db.set('consultations', consults.filter(c => c.id !== id));
  },

  // Products
  getProducts: async (): Promise<Product[]> => {
    await delay();
    return db.get<Product[]>('products', INITIAL_PRODUCTS);
  },
  addProduct: async (product: Product): Promise<void> => {
    await delay();
    const products = db.get<Product[]>('products', INITIAL_PRODUCTS);
    db.set('products', [product, ...products]);
  },
  deleteProduct: async (id: string): Promise<void> => {
    await delay();
    const products = db.get<Product[]>('products', INITIAL_PRODUCTS);
    db.set('products', products.filter(p => p.id !== id));
  },
};
