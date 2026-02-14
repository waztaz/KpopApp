import { db } from '@/config/firebaseConfig';
import { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';
import { useEffect, useState } from 'react';

type QueryBuilder = (ref: FirebaseFirestoreTypes.CollectionReference) => FirebaseFirestoreTypes.Query;

export function useCollection<T>(path: string, queryBuilder?: QueryBuilder) {
    const [data, setData] = useState<T[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        setLoading(true);
        let ref: FirebaseFirestoreTypes.Query = db.collection(path);

        if (queryBuilder) {
            ref = queryBuilder(db.collection(path));
        }

        const unsubscribe = ref.onSnapshot((snapshot) => {
            const results: T[] = [];
            snapshot.forEach((doc) => {
                results.push({ ...doc.data(), id: doc.id } as T);
            });
            setData(results);
            setLoading(false);
        }, (err) => {
            console.error(err);
            setError(err);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [path]); // Note: queryBuilder isn't in deps to avoid infinite loops if passed as arrow function inline

    return { data, loading, error };
}
