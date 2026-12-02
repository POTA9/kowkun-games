import { useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, user } from '@/pages/firebase';

const FirestoreUpdater = () => {
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) return;

      try {
        const docRef = doc(user, 'user', currentUser.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          const keys = ['s', 't', 'record', 'sud', 'score2048', 'login'];

          keys.forEach((key) => {
            const value = data[key];
            if (value !== undefined && value !== null && value !== '') {
              localStorage.setItem(key, String(value));
            } else {
              localStorage.removeItem(key);
            }
          });
          window.dispatchEvent(new Event('recordsUpdated'));
        }
      } catch (error) {
        console.error('Ошибка синхронизации с Firestore:', error);
      }
    });

    return () => unsubscribe();
  }, []);

  return null;
};

export default FirestoreUpdater;