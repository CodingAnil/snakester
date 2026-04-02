export interface SnackItem {
  id: string;
  name: string;
  type: 'veg' | 'non-veg';
  category: string;
  price: number;
  description?: string;
  popular?: boolean;
}

export const snacksData: SnackItem[] = [
  // VEG SNACKS
  // Dry & Roasted Items
  {
    id: 'veg-1',
    name: 'Masala Peanuts',
    type: 'veg',
    category: 'Dry & Roasted Items',
    price: 50,
    description: 'Spicy roasted peanuts with masala',
    popular: true
  },
  {
    id: 'veg-2',
    name: 'Roasted Chana',
    type: 'veg',
    category: 'Dry & Roasted Items',
    price: 40,
    description: 'Crispy roasted chickpeas'
  },
  {
    id: 'veg-3',
    name: 'Salted Cashews',
    type: 'veg',
    category: 'Dry & Roasted Items',
    price: 120,
    description: 'Premium salted cashews'
  },
  {
    id: 'veg-4',
    name: 'Spiced Almonds',
    type: 'veg',
    category: 'Dry & Roasted Items',
    price: 150,
    description: 'Spicy roasted almonds'
  },
  {
    id: 'veg-5',
    name: 'Pudina Makhana',
    type: 'veg',
    category: 'Dry & Roasted Items',
    price: 80,
    description: 'Mint flavored foxnuts'
  },
  {
    id: 'veg-6',
    name: 'Cornflakes Mixture',
    type: 'veg',
    category: 'Dry & Roasted Items',
    price: 60,
    description: 'Crunchy cornflakes mix'
  },
  {
    id: 'veg-7',
    name: 'Nutty Trail Mix',
    type: 'veg',
    category: 'Dry & Roasted Items',
    price: 100,
    description: 'Mixed nuts and dried fruits'
  },
  {
    id: 'veg-8',
    name: 'Diet Chivda',
    type: 'veg',
    category: 'Dry & Roasted Items',
    price: 70,
    description: 'Healthy chivda mix'
  },
  {
    id: 'veg-9',
    name: 'Roasted Foxnuts (Makhana)',
    type: 'veg',
    category: 'Dry & Roasted Items',
    price: 90,
    description: 'Pure roasted foxnuts'
  },
  {
    id: 'veg-10',
    name: 'Cucumber-Carrot Sticks',
    type: 'veg',
    category: 'Dry & Roasted Items',
    price: 30,
    description: 'Fresh vegetable sticks'
  },

  // Fried Chakna Items
  {
    id: 'veg-11',
    name: 'Aloo Bhujia',
    type: 'veg',
    category: 'Fried Chakna Items',
    price: 45,
    description: 'Crispy potato bhujia',
    popular: true
  },
  {
    id: 'veg-12',
    name: 'Moong Dal Mixture',
    type: 'veg',
    category: 'Fried Chakna Items',
    price: 55,
    description: 'Spicy moong dal mix'
  },
  {
    id: 'veg-13',
    name: 'Soya Sticks',
    type: 'veg',
    category: 'Fried Chakna Items',
    price: 40,
    description: 'Crunchy soya sticks'
  },
  {
    id: 'veg-14',
    name: 'Chilli Potato Sticks',
    type: 'veg',
    category: 'Fried Chakna Items',
    price: 50,
    description: 'Spicy potato sticks'
  },
  {
    id: 'veg-15',
    name: 'Kurkure Masala Twist',
    type: 'veg',
    category: 'Fried Chakna Items',
    price: 35,
    description: 'Masala flavored kurkure'
  },
  {
    id: 'veg-16',
    name: 'Classic Sev',
    type: 'veg',
    category: 'Fried Chakna Items',
    price: 40,
    description: 'Traditional sev'
  },

  // Spicy / Tangy
  {
    id: 'veg-17',
    name: 'Chatpata Chana',
    type: 'veg',
    category: 'Spicy / Tangy',
    price: 50,
    description: 'Tangy spiced chickpeas'
  },
  {
    id: 'veg-18',
    name: 'Masala Papdi',
    type: 'veg',
    category: 'Spicy / Tangy',
    price: 45,
    description: 'Spicy papdi crackers'
  },
  {
    id: 'veg-19',
    name: 'Spicy Corn Chaat',
    type: 'veg',
    category: 'Spicy / Tangy',
    price: 60,
    description: 'Spicy corn mixture'
  },
  {
    id: 'veg-20',
    name: 'Masala Lemon',
    type: 'veg',
    category: 'Spicy / Tangy',
    price: 25,
    description: 'Spiced lemon wedges'
  },

  // Mix Platters (Veg Combos)
  {
    id: 'veg-21',
    name: 'Classic Chakna Combo',
    type: 'veg',
    category: 'Mix Platters (Veg Combos)',
    price: 199,
    description: 'Mixed chakna platter',
    popular: true
  },
  {
    id: 'veg-22',
    name: 'Nuts & Namkeen Platter',
    type: 'veg',
    category: 'Mix Platters (Veg Combos)',
    price: 299,
    description: 'Premium nuts and namkeen mix'
  },
  {
    id: 'veg-23',
    name: 'Mohali Masala Mix',
    type: 'veg',
    category: 'Mix Platters (Veg Combos)',
    price: 249,
    description: 'Special Mohali masala mix'
  },
  {
    id: 'veg-24',
    name: 'Ice Cubes',
    type: 'veg',
    category: 'Mix Platters (Veg Combos)',
    price: 20,
    description: 'Fresh ice cubes'
  },
  {
    id: 'veg-25',
    name: 'Soda',
    type: 'veg',
    category: 'Mix Platters (Veg Combos)',
    price: 30,
    description: 'Cold soda bottles'
  },
  {
    id: 'veg-26',
    name: 'Cups/Tissue Pack',
    type: 'veg',
    category: 'Mix Platters (Veg Combos)',
    price: 15,
    description: 'Disposable cups and tissues'
  },

  // NON-VEG SNACKS
  // Cooked or Packed Items
  {
    id: 'nonveg-1',
    name: 'Tandoori Chicken Bites',
    type: 'non-veg',
    category: 'Cooked or Packed Items',
    price: 180,
    description: 'Spicy tandoori chicken pieces',
    popular: true
  },
  {
    id: 'nonveg-2',
    name: 'Spicy Chicken Popcorn',
    type: 'non-veg',
    category: 'Cooked or Packed Items',
    price: 160,
    description: 'Crispy chicken popcorn'
  },
  {
    id: 'nonveg-3',
    name: 'Mutton Seekh Kabab (Ready to eat)',
    type: 'non-veg',
    category: 'Cooked or Packed Items',
    price: 220,
    description: 'Ready to eat mutton seekh kabab'
  },
  {
    id: 'nonveg-4',
    name: 'Egg Bhurji Masala',
    type: 'non-veg',
    category: 'Cooked or Packed Items',
    price: 120,
    description: 'Spicy egg bhurji'
  },
  {
    id: 'nonveg-5',
    name: 'Fish Fingers (fried, packed)',
    type: 'non-veg',
    category: 'Cooked or Packed Items',
    price: 200,
    description: 'Crispy fried fish fingers'
  },
  {
    id: 'nonveg-6',
    name: 'Chicken Soya Chunk Bites',
    type: 'non-veg',
    category: 'Cooked or Packed Items',
    price: 140,
    description: 'Chicken flavored soya chunks'
  },
  {
    id: 'nonveg-7',
    name: 'Patiala Anda Combo',
    type: 'non-veg',
    category: 'Cooked or Packed Items',
    price: 100,
    description: 'Boiled egg with masala and lemon'
  }
];

export const categories = {
  veg: [
    'Dry & Roasted Items',
    'Fried Chakna Items', 
    'Spicy / Tangy',
    'Mix Platters (Veg Combos)'
  ],
  'non-veg': [
    'Cooked or Packed Items'
  ]
};

export const allCategories = [
  'Dry & Roasted Items',
  'Fried Chakna Items',
  'Spicy / Tangy', 
  'Mix Platters (Veg Combos)',
  'Cooked or Packed Items'
]; 