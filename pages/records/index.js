// Records.js
import MainLayout from '@/layouts/MainLayout';
import styles from './Records.module.sass';
import { useEffect, useState } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { user } from '@/pages/firebase';
import { useAuth } from '@/context/AuthContext';

export default function Records() {
  const [records, setRecords] = useState([[], [], [], [], []]);
  const [loading, setLoading] = useState(true);
  const tableTitles = ['t', 'score2048', 'sud', 'record', 's'];
  const tableItems = ['Четыре масти', '2048', 'Судоку', 'Тетрис', 'Змейка'];
  const currentUserLogin = useAuth();

  useEffect(() => {
    const recordsCollection = collection(user, 'user');

    const unsubscribe = onSnapshot(
      recordsCollection,
      (snapshot) => {
        const allRecords = [];
        snapshot.forEach((doc) => {
          allRecords.push({ id: doc.id, ...doc.data() });
        });

        const tableRecords = [[], [], [], [], []];
        allRecords.forEach((record) => {
          if (record.t > 0) tableRecords[0].push(record);
          if (record.score2048 > 0) tableRecords[1].push(record);
          if (record.sud > 0) tableRecords[2].push(record);
          if (record.record > 0) tableRecords[3].push(record);
          if (record.s > 0) tableRecords[4].push(record);
        });

        const sortedRecords = tableRecords.map((table, index) => {
          if (index === 2) {
            return table.sort((a, b) => (a.sud || 0) - (b.sud || 0));
          } else {
            return table.sort((a, b) => (b[tableTitles[index]] || 0) - (a[tableTitles[index]] || 0));
          }
        });

        const limitedRecords = sortedRecords.map(table => table.slice(0, 5));
        setRecords(limitedRecords);
        setLoading(false);
      },
      (error) => {
        console.error('Ошибка подписки на рекорды:', error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className={styles.fullscreenLoading}>
        <div className={styles.loadingSpinner}></div>
        <p>Загрузка рекордов...</p>
      </div>
    );
  }

  const formatTime = (value) => {
    if (value < 1 && value > 0) {
      value = value * 10000;
      const minutes = Math.floor(value / 60);
      const seconds = Math.floor(value % 60);
      return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    } else {
      return value;
    }
  };

  const getAnimationDelay = (index) => {
    return { animationDelay: `${index * 0.1}s` };
  };

  const renderCrown = (table) => {
    if (!currentUserLogin || table.length === 0) return '';

    const currentUserLoginName = currentUserLogin.email.split('@')[0].toLowerCase();
    const firstPlaceUser = table[0];

    const hasCurrentUserFirstPlace = firstPlaceUser &&
      firstPlaceUser.login?.toLowerCase() === currentUserLoginName;

    return hasCurrentUserFirstPlace ? <span className={styles.crown}> 👑</span> : '';
  };

  return (
    <MainLayout>
      <div className={styles.pageContainer}>
        <div className={styles.hero}>
          <h1 className={styles.pageTitle}>Рекорды</h1>
        </div>
        <div className={styles.rec}>
          {records.map((table, tableIndex) => (
            table.length > 0 && (
              <div
                key={tableIndex}
                className={styles.table}
                style={getAnimationDelay(tableIndex)}
              >
                <h2 className={styles.tableTitle}>
                  {tableItems[tableIndex]}
                  {renderCrown(table)}
                </h2>
                <table className={styles.tableContent}>
                  <thead className={styles.tableHeader}>
                    <tr>
                      <th className={styles.tableHeaderCell}>№</th>
                      <th className={styles.tableHeaderCell}>Логин</th>
                      <th className={styles.tableHeaderCell}>Рекорд</th>
                    </tr>
                  </thead>
                  <tbody className={styles.tableBody}>
                    {table.map((record, positionIndex) => {
                      const isCurrentUser = currentUserLogin &&
                        record.login?.toLowerCase() === currentUserLogin.email.split('@')[0].toLowerCase();

                      return (
                        <tr
                          key={record.id}
                          className={`${styles.tableRow} ${isCurrentUser ? styles.currentUser : ''}`}
                        >
                          <td className={`${styles.tableCell} ${styles.positionCell}`}>
                            {positionIndex + 1}
                          </td>
                          <td className={styles.tableCell}>{record.login}</td>
                          <td className={styles.tableCell}>
                            {tableIndex === 2 ? formatTime(record.sud) : record[tableTitles[tableIndex]]}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )
          ))}

          {records.every(table => table.length === 0) && (
            <div className={styles.noRecords}>
              <h2>Пока нет рекордов</h2>
              <p>Сыграйте в игры, чтобы установить первые рекорды!</p>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}