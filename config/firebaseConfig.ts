import auth from '@react-native-firebase/auth';
import database from '@react-native-firebase/database';
import firestore from '@react-native-firebase/firestore';

// Native Firebase is auto-initialized by the native modules.
// We just export the instances for use in the app.

const authInstance = auth();
const db = firestore();
const rtdb = database();

export { authInstance as auth, db, rtdb };
