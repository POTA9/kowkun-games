import { useEffect, useState } from 'react';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, user } from '@/pages/firebase';

const FirestoreUpdater = () => {
  const [firestoreData, setFirestoreData] = useState({});

  // Функция для обновления localStorage из Firestore
  const updateLocalStorageFromFirestore = (data) => {
    const keys = ['s', 't', 'record', 'sud'];
    
    keys.forEach(key => {
      const firestoreValue = data[key];
      const localStorageValue = localStorage.getItem(key);
      
      if (firestoreValue !== undefined && firestoreValue !== null) {
        if (key === 's' || key === 't' || key === 'record') {
          // Для этих ключей берем большее значение
          const currentValue = localStorageValue ? parseInt(localStorageValue, 10) : 0;
          if (firestoreValue > currentValue) {
            localStorage.setItem(key, firestoreValue.toString());
            console.log(`Updated localStorage ${key} from Firestore: ${firestoreValue}`);
          }
        } else if (key === 'sud') {
          // Для 'sud' берем меньшее положительное значение
          const currentValue = localStorageValue ? parseInt(localStorageValue, 10) : 0;
          if (firestoreValue > 0) {
            if (currentValue === 0 || firestoreValue < currentValue) {
              localStorage.setItem(key, firestoreValue.toString());
              console.log(`Updated localStorage ${key} from Firestore: ${firestoreValue}`);
            }
          }
        }
      }
    });
  };

  const updateFirestoreRecords = async () => {
    const uid = auth.currentUser?.uid;
    if (!uid) {
      return;
    }

    const keys = ['s', 't', 'record', 'sud'];

    // Получаем текущие данные из Firestore
    const docRef = doc(user, "user", uid);
    const docSnap = await getDoc(docRef);
    const data = docSnap.exists() ? docSnap.data() : {};
    setFirestoreData(data);

    // Сначала обновляем localStorage из Firestore
    updateLocalStorageFromFirestore(data);

    const promises = keys.map(async (key) => {
      const value = localStorage.getItem(key);
      const firestoreValue = data[key] || 0;

      if (value) {
        const intValue = parseInt(value, 10);

        if (key === 's' || key === 't' || key === 'record') {
          // Обновляем только если новое значение больше предыдущего
          if (intValue > firestoreValue) {
            await setDoc(docRef, { [key]: intValue }, { merge: true });
          }
        } else if (key === 'sud') {
          // Обновляем только если новое значение больше 0 и меньше предыдущего
          if (firestoreValue > 0){
            if (intValue > 0 && intValue < firestoreValue) {
              await setDoc(docRef, { [key]: intValue }, { merge: true });
            }
         } else {
          if (intValue > 0 ) {
            await setDoc(docRef, { [key]: intValue }, { merge: true });
          }
         }
        }
      }
    });

    await Promise.all(promises);

    const updatedDocSnap = await getDoc(docRef);
    const updatedData = updatedDocSnap.exists() ? updatedDocSnap.data() : {};
    setFirestoreData(updatedData);
    
    // После обновления Firestore снова синхронизируем localStorage
    updateLocalStorageFromFirestore(updatedData);
  };

  useEffect(() => {
    const checkAndUpdateFirestore = () => {
      const s = parseInt(localStorage.getItem('s'), 10) || 0;
      const t = parseInt(localStorage.getItem('t'), 10) || 0;
      const record = parseInt(localStorage.getItem('record'), 10) || 0;
      const sud = parseInt(localStorage.getItem('sud'), 10) || 0;

      let firestoreKeyValues = {
        s: firestoreData['s'] || 0,
        t: firestoreData['t'] || 0,
        record: firestoreData['record'] || 0,
        sud: firestoreData['sud'] || 0,
      };

      // Запускаем обновление Firestore только если хотя бы одно условие истинно
      if(firestoreKeyValues.sud > 0){
        if (
          s > firestoreKeyValues.s ||
          t > firestoreKeyValues.t ||
          record > firestoreKeyValues.record ||
          (sud > 0 && sud < firestoreKeyValues.sud)
        ) {
          updateFirestoreRecords();
        }
      } else {
        if (
          s > firestoreKeyValues.s ||
          t > firestoreKeyValues.t ||
          record > firestoreKeyValues.record ||
          (sud > 0)
        ) {
          updateFirestoreRecords();
        }
      }
    };

    // Вызываем функцию при первой загрузке компонента
    checkAndUpdateFirestore();

    const intervalId = setInterval(() => {
      checkAndUpdateFirestore();
    }, 1000); 

    return () => clearInterval(intervalId); 
  }, [firestoreData]);

  return null;
};

export default FirestoreUpdater;