
export interface CategoryHierarchy {
  name: string;
  slug: string;
  subCategories: string[];
}

export interface MotherCategory {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
  categories: CategoryHierarchy[];
}

export const CATEGORIES: MotherCategory[] = [
  {
    id: 'computing',
    name: 'Computing',
    slug: 'computing',
    image: 'https://picsum.photos/seed/mother-comp/600/800',
    description: 'High-performance laptops, desktops, and core hardware components.',
    categories: [
      {
        name: 'Laptops',
        slug: 'laptops',
        subCategories: ['Ultrabooks', 'Gaming Laptops', '2-in-1 Laptops', 'MacBooks', 'Workstations']
      },
      {
        name: 'Desktops',
        slug: 'desktops',
        subCategories: ['Brand PC', 'Mini PC', 'All-in-One PC', 'Gaming PC', 'Servers']
      },
      {
        name: 'Components',
        slug: 'components',
        subCategories: ['Processors', 'Motherboards', 'Graphics Cards', 'RAM', 'Storage', 'PSU']
      }
    ]
  },
  {
    id: 'electronics',
    name: 'Electronics',
    slug: 'electronics',
    image: 'https://picsum.photos/seed/mother-elec/600/800',
    description: 'Daily tech essentials from premium audio to advanced smart wearables.',
    categories: [
      {
        name: 'Audio',
        slug: 'audio',
        subCategories: ['Headphones', 'Earbuds', 'Speakers', 'Soundbars', 'Microphones']
      },
      {
        name: 'Wearables',
        slug: 'wearables',
        subCategories: ['Smartwatches', 'Fitness Trackers', 'Smart Rings', 'VR Headsets']
      },
      {
        name: 'Cameras',
        slug: 'cameras',
        subCategories: ['DSLR', 'Mirrorless', 'Action Cameras', 'Security Cameras', 'Drones']
      }
    ]
  },
  {
    id: 'gadgets',
    name: 'Gadgets & Mobile',
    slug: 'gadgets',
    image: 'https://picsum.photos/seed/mother-gadget/600/800',
    description: 'The latest mobile devices, smart home automation, and tech accessories.',
    categories: [
      {
        name: 'Mobile Phones',
        slug: 'mobile',
        subCategories: ['Smartphones', 'Tablets', 'Feature Phones', 'Refurbished']
      },
      {
        name: 'Accessories',
        slug: 'accessories',
        subCategories: ['Power Banks', 'Chargers', 'Phone Cases', 'Screen Protectors', 'Adapters']
      },
      {
        name: 'Smart Home',
        slug: 'smart-home',
        subCategories: ['Smart Lighting', 'Plugs', 'Home Security', 'Voice Assistants']
      }
    ]
  },
  {
    id: 'office',
    name: 'Office & IT',
    slug: 'office',
    image: 'https://picsum.photos/seed/mother-office/600/800',
    description: 'Professional-grade hardware and networking for modern workspaces.',
    categories: [
      {
        name: 'Networking',
        slug: 'networking',
        subCategories: ['Routers', 'Modems', 'Switches', 'LAN Cables', 'Access Points']
      },
      {
        name: 'Printers',
        slug: 'printers',
        subCategories: ['Laser Printers', 'Inkjet Printers', 'Scanners', 'Toner & Ink']
      },
      {
        name: 'Monitors',
        slug: 'monitors',
        subCategories: ['4K Monitors', 'Gaming Monitors', 'Curved Monitors', 'OLED Displays']
      }
    ]
  }
];
