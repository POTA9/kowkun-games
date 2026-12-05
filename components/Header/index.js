// index.js
import { useRouter } from 'next/router';
import styles from './Header.module.sass';
import { signOut } from 'firebase/auth';
import { useAuth } from '@/context/AuthContext';
import { auth } from '@/pages/firebase';
import { useEffect, useRef, useState } from 'react';
import { FaStickyNote, FaSignOutAlt, FaGamepad, FaTrophy } from 'react-icons/fa';

export default function Header() {
  const { push, pathname } = useRouter();
  const user = useAuth();
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      ['login', 's', 't', 'sud', 'record', 'score2048', 'notes', 'settings'].forEach((key) => {
         localStorage.removeItem(key);
      });
      push('/auth');
    } catch (error) {
      console.error('Ошибка выхода:', error);
    }
  };

  const handleNotes = () => {
    setDropdownOpen(false)
    push('/Top.html');
  };

  const handleRecords = () => {
    setDropdownOpen(false)
    push('/records');
  };

  const handleToggleDropdown = () => {
    setDropdownOpen(prev => !prev);
  };

  const handleNavigation = (path) => {
    push(path);
    setDropdownOpen(false);
  };

  // Проверяем, находимся ли мы на странице рекордов
  const isRecordsPage = pathname === '/records';

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.navigation}>
        <div 
          className={styles.logo}
          onClick={() => push('/')}
        >
          Kowkun Games
        </div>
        
        
      </div>
      
      {user && (
        <div className={styles.userMenu} ref={dropdownRef}>
          <div 
            className={`${styles.userName} ${isDropdownOpen ? styles.open : ''}`}
            onClick={handleToggleDropdown}
          >
            <FaGamepad className={styles.icon} />
            {localStorage.getItem('login')}
          </div>
          {isDropdownOpen && (
            <div className={styles.dropdown}>
              <div className={styles.dropdownItem} onClick={handleNotes}>
                <FaStickyNote className={styles.icon} /> 
                Заметки
              </div>
              
              {/* Скрываем ссылку на рекорды, если мы уже на странице рекордов */}
              {!isRecordsPage && (
                <div className={styles.dropdownItem} onClick={handleRecords}>
                  <FaTrophy className={styles.icon} /> 
                  Рекорды
                </div>
              )}
              
              <div className={styles.separator}></div>
              <div 
                className={`${styles.dropdownItem} ${styles.logout}`} 
                onClick={handleSignOut}
              >
                <FaSignOutAlt className={styles.icon} /> 
                Выход
              </div>
            </div>
          )}
        </div>
      )}
    </header>
  );
}