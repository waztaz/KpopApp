import { db } from '@/config/firebaseConfig';
import type { Location } from './types';

export const getLocations = async (): Promise<Location[]> => {
    try {
        const snapshot = await db.collection('locations').get();
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Location));
    } catch (e) {
        console.error('Failed to fetch locations from Firestore', e);
        return [];
    }
};

export const getLocationById = async (id: string): Promise<Location | undefined> => {
    try {
        const doc = await db.collection('locations').doc(id).get();
        if (doc.exists) {
            return { id: doc.id, ...doc.data() } as Location;
        }
        return undefined;
    } catch (e) {
        console.error(`Failed to fetch location ${id}`, e);
        return undefined;
    }
};
