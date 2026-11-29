import Header from '@/components/Header'
import styles from './MainLayout.module.sass'
import Footer from '@/components/Footer'
import { useRouter } from 'next/router';
import { useEffect } from 'react';


export default function MainLayout({ children }) {
  const { push, pathname } = useRouter();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('login');

    // Если пользователь не авторизован и не на странице auth, перенаправляем на /auth
    if (!isLoggedIn && pathname !== '/auth') {
      push('/auth');
    }
  }, [pathname, push]);

    return (
      <main className={styles.main}>
        <Header />

        {children}
        
        <Footer />
      </main>
    )
  }