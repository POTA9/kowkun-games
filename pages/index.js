// index.js
import { array } from '@/helpers/js/array';
import MainLayout from '@/layouts/MainLayout';
import styles from '@/styles/Home.module.sass';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Home() {
  const [isClient, setIsClient] = useState(false);
  const [, setRefreshTick] = useState(0);

  useEffect(() => {
    setIsClient(true);

    const refreshRecords = () => {
      setRefreshTick((prev) => prev + 1);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        refreshRecords();
      }
    };

    window.addEventListener('pageshow', refreshRecords);
    window.addEventListener('focus', refreshRecords);
    window.addEventListener('storage', refreshRecords);
    window.addEventListener('recordsUpdated', refreshRecords);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('pageshow', refreshRecords);
      window.removeEventListener('focus', refreshRecords);
      window.removeEventListener('storage', refreshRecords);
      window.removeEventListener('recordsUpdated', refreshRecords);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const getRecord = (name) => {
    if (typeof window !== "undefined") {
      const value = localStorage.getItem(name);
      if (value && value > 0) {
        if (name === 'sud') {
          let result = parseFloat(value);
          if (result < 1 && result > 0) {
            result *= 10000;
            const minutes = Math.floor(result / 60);
            const seconds = Math.floor(result % 60);
            return `Рекорд: ${minutes}:${seconds.toString().padStart(2, '0')}`;
          } else {
            return `Результат: ${value}`;
          }
        } else {
          return `Рекорд: ${value}`;
        }
      }
    }
    return null;
  };

  return (
    <MainLayout>
      <div className={styles.container}>
        <div className={styles.hero}>
          <h1 className={styles.title}>Игровая коллекция</h1>
        </div>

        <div className={styles.main}>
          {array.map((game, index) => (
            <div key={game.name} className={styles.gameCard} style={{ animationDelay: `${index * 0.1}s` }}>
              <Link href={game.link} className={styles.card}>
                <div className={styles.cardHeader}>
                  <div className={styles.name}>
                    <u>{game.name}</u>
                  </div>
                  <div className={styles.gameIcon}>{game.icon}</div>
                </div>

                <div className={styles.cardContent}>
                  <span className={styles.caption}>
                    {game.caption}
                  </span>
                </div>

                <div className={styles.cardFooter}>
                  {isClient && getRecord(game.localStorageName) ? (
                    <div className={styles.record}>
                      {getRecord(game.localStorageName)}
                    </div>
                  ) : (
                    <div></div>
                  )}
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}