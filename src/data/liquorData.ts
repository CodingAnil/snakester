export interface LiquorItem {
  id: string;
  name: string;
  category: 'Whisky' | 'Rum' | 'Vodka' | 'Beer' | 'Wine' | 'Gin';
  price: number;
  volume: string;
  description?: string;
  popular?: boolean;
  image?: string;
}

export const liquorData: LiquorItem[] = [
  // WHISKY
  {
    id: 'whisky-1',
    name: 'Royal Challenge',
    category: 'Whisky',
    price: 850,
    volume: '750ml',
    description: 'Premium Indian whisky',
    popular: true
  },
  {
    id: 'whisky-2',
    name: 'Blenders Pride',
    category: 'Whisky',
    price: 950,
    volume: '750ml',
    description: 'Smooth blended whisky',
    popular: true
  },
  {
    id: 'whisky-3',
    name: 'Imperial Blue',
    category: 'Whisky',
    price: 750,
    volume: '750ml',
    description: 'Classic Indian whisky'
  },
  {
    id: 'whisky-4',
    name: 'Officer\'s Choice',
    category: 'Whisky',
    price: 650,
    volume: '750ml',
    description: 'Popular choice whisky'
  },
  {
    id: 'whisky-5',
    name: 'McDowell\'s No.1',
    category: 'Whisky',
    price: 700,
    volume: '750ml',
    description: 'Premium McDowell\'s whisky'
  },
  {
    id: 'whisky-6',
    name: 'Seagram\'s 100 Pipers',
    category: 'Whisky',
    price: 1200,
    volume: '750ml',
    description: 'Premium imported whisky'
  },
  {
    id: 'whisky-7',
    name: 'Jack Daniel\'s',
    category: 'Whisky',
    price: 2800,
    volume: '750ml',
    description: 'American whiskey',
    popular: true
  },
  {
    id: 'whisky-8',
    name: 'Chivas Regal',
    category: 'Whisky',
    price: 4500,
    volume: '750ml',
    description: 'Premium scotch whisky'
  },

  // RUM
  {
    id: 'rum-1',
    name: 'Old Monk',
    category: 'Rum',
    price: 350,
    volume: '750ml',
    description: 'Classic dark rum',
    popular: true
  },
  {
    id: 'rum-2',
    name: 'Bacardi White',
    category: 'Rum',
    price: 1200,
    volume: '750ml',
    description: 'Premium white rum'
  },
  {
    id: 'rum-3',
    name: 'Captain Morgan',
    category: 'Rum',
    price: 1800,
    volume: '750ml',
    description: 'Spiced rum'
  },
  {
    id: 'rum-4',
    name: 'Havana Club',
    category: 'Rum',
    price: 2200,
    volume: '750ml',
    description: 'Cuban rum'
  },
  {
    id: 'rum-5',
    name: 'Malibu',
    category: 'Rum',
    price: 1600,
    volume: '750ml',
    description: 'Coconut flavored rum'
  },

  // VODKA
  {
    id: 'vodka-1',
    name: 'Smirnoff',
    category: 'Vodka',
    price: 800,
    volume: '750ml',
    description: 'Premium vodka',
    popular: true
  },
  {
    id: 'vodka-2',
    name: 'Absolut',
    category: 'Vodka',
    price: 1500,
    volume: '750ml',
    description: 'Swedish vodka'
  },
  {
    id: 'vodka-3',
    name: 'Grey Goose',
    category: 'Vodka',
    price: 3500,
    volume: '750ml',
    description: 'Premium French vodka'
  },
  {
    id: 'vodka-4',
    name: 'Ketel One',
    category: 'Vodka',
    price: 2800,
    volume: '750ml',
    description: 'Dutch vodka'
  },
  {
    id: 'vodka-5',
    name: 'Belvedere',
    category: 'Vodka',
    price: 4200,
    volume: '750ml',
    description: 'Polish premium vodka'
  },

  // BEER
  {
    id: 'beer-1',
    name: 'Kingfisher Strong',
    category: 'Beer',
    price: 120,
    volume: '650ml',
    description: 'Strong lager beer',
    popular: true
  },
  {
    id: 'beer-2',
    name: 'Tuborg Strong',
    category: 'Beer',
    price: 140,
    volume: '650ml',
    description: 'Premium strong beer'
  },
  {
    id: 'beer-3',
    name: 'Carlsberg',
    category: 'Beer',
    price: 110,
    volume: '650ml',
    description: 'Danish lager'
  },
  {
    id: 'beer-4',
    name: 'Heineken',
    category: 'Beer',
    price: 180,
    volume: '650ml',
    description: 'Dutch premium beer'
  },
  {
    id: 'beer-5',
    name: 'Corona Extra',
    category: 'Beer',
    price: 220,
    volume: '330ml',
    description: 'Mexican beer'
  },
  {
    id: 'beer-6',
    name: 'Budweiser',
    category: 'Beer',
    price: 160,
    volume: '650ml',
    description: 'American beer'
  },

  // WINE
  {
    id: 'wine-1',
    name: 'Sula Red Wine',
    category: 'Wine',
    price: 450,
    volume: '750ml',
    description: 'Indian red wine',
    popular: true
  },
  {
    id: 'wine-2',
    name: 'Sula White Wine',
    category: 'Wine',
    price: 420,
    volume: '750ml',
    description: 'Indian white wine'
  },
  {
    id: 'wine-3',
    name: 'Jacob\'s Creek',
    category: 'Wine',
    price: 1200,
    volume: '750ml',
    description: 'Australian wine'
  },
  {
    id: 'wine-4',
    name: 'Yellow Tail',
    category: 'Wine',
    price: 1800,
    volume: '750ml',
    description: 'Australian wine'
  },
  {
    id: 'wine-5',
    name: 'Moet & Chandon',
    category: 'Wine',
    price: 8500,
    volume: '750ml',
    description: 'Champagne'
  },

  // GIN
  {
    id: 'gin-1',
    name: 'Bombay Sapphire',
    category: 'Gin',
    price: 2200,
    volume: '750ml',
    description: 'Premium London dry gin',
    popular: true
  },
  {
    id: 'gin-2',
    name: 'Tanqueray',
    category: 'Gin',
    price: 2800,
    volume: '750ml',
    description: 'London dry gin'
  },
  {
    id: 'gin-3',
    name: 'Hendrick\'s',
    category: 'Gin',
    price: 4500,
    volume: '750ml',
    description: 'Scottish gin'
  },
  {
    id: 'gin-4',
    name: 'Beefeater',
    category: 'Gin',
    price: 1800,
    volume: '750ml',
    description: 'London dry gin'
  },
  {
    id: 'gin-5',
    name: 'Gordon\'s',
    category: 'Gin',
    price: 1200,
    volume: '750ml',
    description: 'Classic London dry gin'
  }
];

export const categories = ['Whisky', 'Rum', 'Vodka', 'Beer', 'Wine', 'Gin'] as const; 