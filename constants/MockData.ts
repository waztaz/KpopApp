export interface Story {
    id: string;
    title: string;
    imageUrl: string;
    isUrgent: boolean; // Red border if true
}

export interface NewsItem {
    id: string;
    category: 'ALERT' | 'UPDATE' | 'MERCH' | 'SCHEDULE';
    title: string;
    description: string;
    timestamp: string;
    color: string;
}

export const MOCK_STORIES: Story[] = [
    {
        id: '1',
        title: 'NCT WISH',
        imageUrl: 'https://placehold.co/100x100/FF007F/FFFFFF?text=NCT',
        isUrgent: true,
    },
    {
        id: '2',
        title: 'Queue Info',
        imageUrl: 'https://placehold.co/100x100/CCFF00/000000?text=Queue',
        isUrgent: false,
    },
    {
        id: '3',
        title: 'NewJeans',
        imageUrl: 'https://placehold.co/100x100/00FFFF/000000?text=NJ',
        isUrgent: false,
    },
    {
        id: '4',
        title: 'Food Court',
        imageUrl: 'https://placehold.co/100x100/FFA500/000000?text=Food',
        isUrgent: false,
    },
];

export interface Circle {
    id: string;
    name: string;
    category: string;
    activeUsers: number;
    imageUrl: string;
}

export interface ChatMessage {
    id: string;
    user: string;
    avatar: string;
    content: string;
    timestamp: string;
    role?: 'admin' | 'user';
}

export const MOCK_CIRCLES: Circle[] = [
    {
        id: '1',
        name: 'NCT WISH Trading 💚',
        category: 'Trading',
        activeUsers: 405,
        imageUrl: 'https://placehold.co/100x100/CCFF00/000000?text=WISH',
    },
    {
        id: '2',
        name: 'Solo Stans Only 🤫',
        category: 'Gossip',
        activeUsers: 1200,
        imageUrl: 'https://placehold.co/100x100/FF007F/FFFFFF?text=SOLO',
    },
    {
        id: '3',
        name: 'Lunch Buddies @ Hall B',
        category: 'Meetup',
        activeUsers: 56,
        imageUrl: 'https://placehold.co/100x100/00FFFF/000000?text=FOOD',
    },
];

export const MOCK_MESSAGES: ChatMessage[] = [
    {
        id: '1',
        user: 'K-Pop Admin',
        avatar: 'https://placehold.co/50x50/000000/FFFFFF?text=ADM',
        content: '🚨 Please keep trading to the designated zones!',
        timestamp: '14:02',
        role: 'admin',
    },
    {
        id: '2',
        user: 'BunnyFan99',
        avatar: 'https://placehold.co/50x50/555/FFF',
        content: 'Anyone have the WISH Photocard set A? I have B for trade!',
        timestamp: '14:03',
    },
    {
        id: '3',
        user: 'Sana4Life',
        avatar: 'https://placehold.co/50x50/333/FFF',
        content: 'The queue for food is insane rn 😭',
        timestamp: '14:04',
    },
];

export const MOCK_NEWS: NewsItem[] = [
    {
        id: '1',
        category: 'ALERT',
        title: '🚨 NCT WISH Booth Queue Opening!',
        description: 'The queue for the exclusive fan meet is strictly opening at 14:00. Do not run.',
        timestamp: '2 mins ago',
        color: '#FF007F', // Neon Pink
    },
    {
        id: '2',
        category: 'SCHEDULE',
        title: 'Main Stage Delay',
        description: 'The Sound Check for IVE has been pushed back by 15 minutes due to technical setup.',
        timestamp: '15 mins ago',
        color: '#CCFF00', // Acid Green
    },
    {
        id: '3',
        category: 'MERCH',
        title: 'Sold Out: Bunny Cap',
        description: 'The limited edition Bunny Cap at Booth A12 is effectively sold out for the day.',
        timestamp: '1 hour ago',
        color: '#00FFFF', // Cyan
    },
];

// Da-zi Finder Types
export interface UserProfile {
    id: string;
    name: string;
    avatar: string;
    age: number;
    location: string;
    favoriteGroups: string[];
    interests: string[];
    lookingFor: 'concert' | 'trading' | 'explore' | 'all';
    bio: string;
    isOnline: boolean;
    distance?: number; // km away
    matchScore?: number; // 0-100
    isVerified?: boolean; // Verified badge
    qrCode?: string; // QR code for meetup (mock data)
}

export interface MatchCriteria {
    maxDistance?: number;
    preferredGroups?: string[];
    minMatchScore?: number;
}

export const MOCK_PROFILES: UserProfile[] = [
    {
        id: '1',
        name: 'Bunny99',
        avatar: 'https://placehold.co/100x100/FF007F/FFFFFF?text=BB',
        age: 22,
        location: 'Hall A',
        favoriteGroups: ['NewJeans', 'LE SSERAFIM'],
        interests: ['Trading', 'Photocards', 'Food'],
        lookingFor: 'trading',
        bio: 'Looking to trade NewJeans photocards! 🐰',
        isOnline: true,
        distance: 0.5,
        matchScore: 92,
        isVerified: true,
        qrCode: 'MEETUP:BUNNY99:HALL_A:2024',
    },
    {
        id: '2',
        name: 'NCTzen4Life',
        avatar: 'https://placehold.co/100x100/CCFF00/000000?text=NC',
        age: 24,
        location: 'Hall B',
        favoriteGroups: ['NCT WISH', 'NCT 127'],
        interests: ['Concert', 'Fan-signs', 'Merch'],
        lookingFor: 'concert',
        bio: 'Going to NCT WISH fan-sign! Anyone want to queue together?',
        isOnline: true,
        distance: 1.2,
        matchScore: 85,
        isVerified: true,
        qrCode: 'MEETUP:NCTZEN4LIFE:HALL_B:2024',
    },
    {
        id: '3',
        name: 'SoloStan',
        avatar: 'https://placehold.co/100x100/00FFFF/000000?text=SS',
        age: 20,
        location: 'Main Stage',
        favoriteGroups: ['IVE', 'aespa'],
        interests: ['Photography', 'Vlogs', 'Explore'],
        lookingFor: 'explore',
        bio: 'Solo stan looking for friends to explore the festival!',
        isOnline: false,
        distance: 2.1,
        matchScore: 78,
        isVerified: false,
        qrCode: 'MEETUP:SOLOSTAN:MAIN_STAGE:2024',
    },
    {
        id: '4',
        name: 'MelonLover',
        avatar: 'https://placehold.co/100x100/FFA500/000000?text=ML',
        age: 26,
        location: 'Food Court',
        favoriteGroups: ['NewJeans', 'RIIZE'],
        interests: ['Food', 'Trading', 'Social'],
        lookingFor: 'all',
        bio: 'Hungry and looking for friends! Also trading photocards 🍉',
        isOnline: true,
        distance: 0.8,
        matchScore: 88,
        isVerified: true,
        qrCode: 'MEETUP:MELONLOVER:FOOD_COURT:2024',
    },
];

// Ticket Sniper Types
export interface TicketSale {
    id: string;
    artist: string;
    event: string;
    location: string;
    saleTime: Date;
    price: string;
    quantity: number;
    soldOut: boolean;
    link?: string;
    category: 'fan-sign' | 'merch' | 'vip' | 'general';
}

export interface SniperSettings {
    autoClick: boolean;
    notificationTime: number; // minutes before sale
    targetQuantity: number;
}

export const MOCK_TICKET_SALES: TicketSale[] = [
    {
        id: '1',
        artist: 'NCT WISH',
        event: 'Surprise Fan-sign',
        location: 'Hall A, Booth 12',
        saleTime: new Date(Date.now() + 10 * 60 * 1000), // 10 minutes from now
        price: '₩50,000',
        quantity: 20,
        soldOut: false,
        category: 'fan-sign',
        link: 'https://example.com/tickets/nct-wish',
    },
    {
        id: '2',
        artist: 'NewJeans',
        event: 'Limited Edition Merch Drop',
        location: 'Booth A12',
        saleTime: new Date(Date.now() + 30 * 60 * 1000), // 30 minutes from now
        price: '₩80,000',
        quantity: 50,
        soldOut: false,
        category: 'merch',
        link: 'https://example.com/tickets/newjeans',
    },
    {
        id: '3',
        artist: 'IVE',
        event: 'VIP Sound Check',
        location: 'Main Stage',
        saleTime: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
        price: '₩150,000',
        quantity: 10,
        soldOut: false,
        category: 'vip',
        link: 'https://example.com/tickets/ive',
    },
];

// Photocard Collection Types (Gamification)
export interface Photocard {
    id: string;
    artist: string;
    member?: string;
    name: string;
    imageUrl: string;
    rarity: 'common' | 'rare' | 'epic' | 'legendary';
    booth: string;
    collectedAt: Date;
    description: string;
}

export interface Booth {
    id: string;
    name: string;
    location: string;
    artist: string;
    totalPhotocards: number;
    collectedPhotocards: number;
    color: string;
}

export const MOCK_BOOTHS: Booth[] = [
    {
        id: '1',
        name: 'NCT WISH Booth',
        location: 'Hall A, Booth 12',
        artist: 'NCT WISH',
        totalPhotocards: 5,
        collectedPhotocards: 2,
        color: '#CCFF00',
    },
    {
        id: '2',
        name: 'NewJeans Merch',
        location: 'Booth A12',
        artist: 'NewJeans',
        totalPhotocards: 7,
        collectedPhotocards: 4,
        color: '#FF007F',
    },
    {
        id: '3',
        name: 'IVE Fan Zone',
        location: 'Main Stage',
        artist: 'IVE',
        totalPhotocards: 6,
        collectedPhotocards: 1,
        color: '#00FFFF',
    },
    {
        id: '4',
        name: 'LE SSERAFIM Pop-up',
        location: 'Hall B, Booth 8',
        artist: 'LE SSERAFIM',
        totalPhotocards: 5,
        collectedPhotocards: 0,
        color: '#FFA500',
    },
];

// Badge ID Types
export interface UserBadge {
    id: string;
    badgeNumber: string;
    name: string;
    avatar: string;
    level: number;
    tier: 'bronze' | 'silver' | 'gold' | 'platinum' | 'vip';
    festivalName: string;
    qrCode: string;
    joinedDate: Date;
    verified: boolean;
    points: number;
}

export const MOCK_USER_BADGE: UserBadge = {
    id: 'user1',
    badgeNumber: 'KF-2024-084721',
    name: 'K-Fest Fan',
    avatar: 'https://placehold.co/120x120/FF007F/FFFFFF?text=KF',
    level: 12,
    tier: 'gold',
    festivalName: 'K-FEST CONNECT 2024',
    qrCode: 'BADGE:KF-2024-084721:USER1',
    joinedDate: new Date('2024-01-15'),
    verified: true,
    points: 2840,
};

export const MOCK_PHOTOCARDS: Photocard[] = [
    {
        id: '1',
        artist: 'NCT WISH',
        member: 'Riku',
        name: 'Riku - Pink Edition',
        imageUrl: 'https://placehold.co/200x300/FF007F/FFFFFF?text=RIKU',
        rarity: 'epic',
        booth: 'NCT WISH Booth',
        collectedAt: new Date(),
        description: 'Collected at Hall A, Booth 12',
    },
    {
        id: '2',
        artist: 'NCT WISH',
        member: 'Yushi',
        name: 'Yushi - Special Edition',
        imageUrl: 'https://placehold.co/200x300/CCFF00/000000?text=YUSHI',
        rarity: 'rare',
        booth: 'NCT WISH Booth',
        collectedAt: new Date(),
        description: 'Collected at Hall A, Booth 12',
    },
    {
        id: '3',
        artist: 'NewJeans',
        member: 'Hanni',
        name: 'Hanni - Bunny Cap',
        imageUrl: 'https://placehold.co/200x300/00FFFF/000000?text=HANNI',
        rarity: 'legendary',
        booth: 'NewJeans Merch',
        collectedAt: new Date(),
        description: 'Collected at Booth A12',
    },
    {
        id: '4',
        artist: 'NewJeans',
        member: 'Minji',
        name: 'Minji - Blue Edition',
        imageUrl: 'https://placehold.co/200x300/0000FF/FFFFFF?text=MINJI',
        rarity: 'rare',
        booth: 'NewJeans Merch',
        collectedAt: new Date(),
        description: 'Collected at Booth A12',
    },
    {
        id: '5',
        artist: 'NewJeans',
        member: 'Danielle',
        name: 'Danielle - Summer',
        imageUrl: 'https://placehold.co/200x300/FFA500/000000?text=DANIELLE',
        rarity: 'common',
        booth: 'NewJeans Merch',
        collectedAt: new Date(),
        description: 'Collected at Booth A12',
    },
    {
        id: '6',
        artist: 'NewJeans',
        member: 'Haerin',
        name: 'Haerin - Cat Edition',
        imageUrl: 'https://placehold.co/200x300/FF69B4/000000?text=HAERIN',
        rarity: 'epic',
        booth: 'NewJeans Merch',
        collectedAt: new Date(),
        description: 'Collected at Booth A12',
    },
    {
        id: '7',
        artist: 'IVE',
        member: 'Yujin',
        name: 'Yujin - VIP Sound Check',
        imageUrl: 'https://placehold.co/200x300/FF1493/FFFFFF?text=YUJIN',
        rarity: 'legendary',
        booth: 'IVE Fan Zone',
        collectedAt: new Date(),
        description: 'Collected at Main Stage',
    },
];
