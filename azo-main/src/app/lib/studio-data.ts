
export interface StudioUser {
  id: string;
  name: string;
  avatar: string;
  isVerified?: boolean;
  isFollowing?: boolean;
  isFriend?: boolean;
  bio?: string;
}

export interface StudioStory {
  id: string;
  user: StudioUser;
  image: string;
  viewed?: boolean;
}

export interface StudioPost {
  id: string;
  user: StudioUser;
  content: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  mentionedProductId?: string;
  timestamp: string;
  stats: {
    reactions: number;
    comments: number;
    shares: number;
  };
  topReactions?: string[];
}

export interface StudioReel {
  id: string;
  user: StudioUser;
  videoUrl: string;
  description: string;
  mentionedProductId: string;
  stats: {
    likes: number;
    comments: number;
    shares: number;
  };
}

export const STUDIO_USERS: Record<string, StudioUser> = {
  alex: { 
    id: 'u1', 
    name: 'Alex Thompson', 
    avatar: 'https://picsum.photos/seed/alex/100/100', 
    isVerified: true,
    isFollowing: true,
    bio: 'Tech enthusiast & reviewer'
  },
  sara: { 
    id: 'u2', 
    name: 'Sara Gadgets', 
    avatar: 'https://picsum.photos/seed/sara/100/100',
    isFollowing: false,
    isFriend: false,
    bio: 'Finding the best daily tech'
  },
  tech_guru: { 
    id: 'u3', 
    name: 'The Tech Guru', 
    avatar: 'https://picsum.photos/seed/guru/100/100', 
    isVerified: true,
    isFollowing: false,
    isFriend: true,
    bio: 'Master of Hardware'
  },
  jamie: { 
    id: 'u4', 
    name: 'Jamie Vlogs', 
    avatar: 'https://picsum.photos/seed/jamie/100/100',
    isFollowing: false,
    bio: 'Setup inspiration'
  },
};

export const STORIES: StudioStory[] = [
  { id: 's1', user: STUDIO_USERS.alex, image: 'https://picsum.photos/seed/s1/400/700' },
  { id: 's2', user: STUDIO_USERS.sara, image: 'https://picsum.photos/seed/s2/400/700' },
  { id: 's3', user: STUDIO_USERS.tech_guru, image: 'https://picsum.photos/seed/s3/400/700' },
  { id: 's4', user: STUDIO_USERS.jamie, image: 'https://picsum.photos/seed/s4/400/700' },
];

export const POSTS: StudioPost[] = [
  {
    id: 'p1',
    user: STUDIO_USERS.tech_guru,
    content: "Just unboxed the new Sync Prime Headphones. The noise cancellation is absolutely world-class! Highly recommend these for frequent travelers. #AudioLife #ShopSync",
    mediaUrl: 'https://picsum.photos/seed/hp-post/800/800',
    mediaType: 'image',
    mentionedProductId: '1',
    timestamp: '2h ago',
    stats: { reactions: 1240, comments: 85, shares: 12 },
    topReactions: ['❤️', '🔥', '👍']
  },
  {
    id: 'p2',
    user: STUDIO_USERS.sara,
    content: "My morning setup with the ASUS ROG Zephyrus G14. This thing is a beast for video editing and gaming. The Nebula display is gorgeous! 😍",
    mediaUrl: 'https://picsum.photos/seed/asus-post/800/800',
    mediaType: 'image',
    mentionedProductId: 'laptop-2',
    timestamp: '5h ago',
    stats: { reactions: 850, comments: 42, shares: 5 },
    topReactions: ['😮', '❤️']
  }
];

export const REELS: StudioReel[] = [
  {
    id: 'r1',
    user: STUDIO_USERS.alex,
    videoUrl: 'https://picsum.photos/seed/reel1/400/700',
    description: "Testing the water resistance of the SyncWatch Pro 2! 💦⌚ #TechReview #Smartwatch",
    mentionedProductId: '2',
    stats: { likes: 5400, comments: 210, shares: 45 }
  },
  {
    id: 'r2',
    user: STUDIO_USERS.jamie,
    videoUrl: 'https://picsum.photos/seed/reel2/400/700',
    description: "MacBook Pro M3 Max speed test! Rendering 4K video like it's nothing. 🚀",
    mentionedProductId: 'laptop-1',
    stats: { likes: 12500, comments: 890, shares: 120 }
  }
];
