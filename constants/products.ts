export interface Product {
    id: string;
    name: string;
    category: 'panel' | 'battery' | 'inverter';
    description: string;
    price: string;
    specs: string[];
    image: string;
  }
  
  export const products: Product[] = [
    // Panels
    {
      id: 'shark-590',
      name: 'Shark Bifacial 590W',
      category: 'panel',
      description: 'The world\'s most powerful solar panel for residential use, featuring bifacial technology.',
      price: 'Rs. 18,500',
      specs: ['Energy from both sides', 'TopCon Technology', '25-year Warranty'],
      image: '/product-panel.png'
    },
    {
      id: 'dib-550',
      name: 'DIB Series 550W Black',
      category: 'panel',
      description: 'Ultra-sleek all-black solar modules designed for premium architectural integration.',
      price: 'Rs. 17,200',
      specs: ['All-Black Aesthetic', 'High Density Cells', 'Anti-Reflective'],
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=1200'
    },
    // Batteries
    {
      id: 'caml-100ah',
      name: 'CAML 100Ah Lithium',
      category: 'battery',
      description: 'High-density lithium battery storage system optimized for 15+ years of cycling.',
      price: 'Rs. 1,25,000',
      specs: ['5kWh Storage', 'LiFePO4 Chemistry', 'Compact Design'],
      image: '/product-battery.png'
    },
    {
      id: 'atom-5k',
      name: 'Atom 5k Smart Battery',
      category: 'battery',
      description: 'Next-gen compact wall-mounted storage with real-time app monitoring and AI balancing.',
      price: 'Rs. 1,35,000',
      specs: ['AI Load Balancing', 'Ultra-Slim Profile', 'Fast Charge Tech'],
      image: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=1200'
    },
    // Inverters
    {
      id: 'fusion-hybrid-5',
      name: 'Fusion Hybrid 5kVA',
      category: 'inverter',
      description: 'Intelligent hybrid inverter that manages power between solar, battery, and grid.',
      price: 'Rs. 48,000',
      specs: ['Smart App Control', 'Pure Sine Wave', 'High Efficiency'],
      image: '/product-inverter.png'
    },
    {
      id: 'titan-10',
      name: 'Titan 10kVA Industrial',
      category: 'inverter',
      description: 'Heavy-duty industrial grade hybrid inverter designed for high-load commercial sites.',
      price: 'Rs. 95,000',
      specs: ['10kVA High Output', 'Rugged Build', 'Parallel Ready'],
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1200'
    }
  ];
