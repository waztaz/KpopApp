import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Location } from '@/lib/types';

export const K_CULTURE_LOCATIONS: Location[] = [
    {
        id: '1',
        name: 'Olive Young - Myeongdong Flagship',
        category: 'Olive Young',
        coordinates: { lat: 37.5635, lng: 126.983 },
        address: '53 Myeongdong-gil, Jung-gu, Seoul',
        hours: '10:00 AM - 10:30 PM',
        tags: ['Beauty', 'Skincare', 'Makeup'],
        actionLinks: [
            { title: 'Website', url: 'https://global.oliveyoung.com/', type: 'website' }
        ],
        image: { url: PlaceHolderImages[0]?.imageUrl || '', hint: 'Olive Young Store' },
    },
    {
        id: '2',
        name: 'HYBE INSIGHT',
        category: 'K-pop Holy Sites',
        coordinates: { lat: 37.528, lng: 126.965 },
        address: '42 Hangang-daero, Yongsan-gu, Seoul',
        tags: ['BTS', 'Museum', 'Agency'],
        actionLinks: [
            { title: 'Book Tickets', url: 'https://hybeinsight.com/', type: 'reservation' }
        ],
        image: { url: PlaceHolderImages[1]?.imageUrl || '', hint: 'HYBE Insight' },
    },
    {
        id: '3',
        name: 'Cafe Onion Anguk',
        category: 'Cafe',
        coordinates: { lat: 37.577, lng: 126.986 },
        address: '5 Gyedong-gil, Jongno-gu, Seoul',
        tags: ['Hanok', 'Bakery', 'Coffee'],
        image: { url: PlaceHolderImages[2]?.imageUrl || '', hint: 'Cafe Onion' },
    },
    {
        id: '4',
        name: 'Theme Dermatology',
        category: 'Dermatology',
        coordinates: { lat: 37.502, lng: 127.026 },
        address: 'Gangnam-gu, Seoul',
        postId: 'seed-kbeauty-1',
        actionLinks: [
            { title: 'Book Promo via Partner', url: 'https://partner.booking.com/theme', type: 'partner' },
            { title: 'Call Clinic', url: 'tel:+82-2-1234-5678', type: 'call' }
        ],
        image: { url: PlaceHolderImages[3]?.imageUrl || '', hint: 'Dermatology Clinic' },
    },
];
