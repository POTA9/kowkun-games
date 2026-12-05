import { useRouter } from 'next/router';
import { auth, user } from '@/pages/firebase';
import { signInWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import { useState, useRef, useEffect } from 'react';
import styles from './Auth.module.sass';
import { ToastContainer, toast } from 'react-toastify';
import { doc, getDoc } from "firebase/firestore";
import 'react-toastify/dist/ReactToastify.css';


export default function AuthPage() {
  const { push } = useRouter();
  const [formData, setFormData] = useState({});
  const [checkingAuth, setCheckingAuth] = useState(true);
  const toastIdRef = useRef(null);
  const isLoggingInRef = useRef(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser && !isLoggingInRef.current) {
        push('/');
      } else {
        setCheckingAuth(false);
      }
    });
    return () => unsubscribe();
  }, [push]);

  const handleInput = (id, name, value) => {
    setFormData(prevData => ({ ...prevData, [id]: value }));
  };

  const handleLogin = async () => {
    if (!formData.login || !formData.password) {
      if (!toast.isActive(toastIdRef.current)) {
        toastIdRef.current = toast.error('Введите логин и пароль');
      }
      return;
    }

    isLoggingInRef.current = true;

    try {
      const userCredential = await signInWithEmailAndPassword(auth, `${formData.login}@example.com`, formData.password);
      const uid = userCredential.user.uid;

      const docRef = doc(user, "user", uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const userData = docSnap.data();
        if (typeof window !== 'undefined') {
          localStorage.setItem('s', userData.s || '');
          localStorage.setItem('sud', userData.sud || '');
          localStorage.setItem('t', userData.t || '');
          localStorage.setItem('record', userData.record || '');
          localStorage.setItem('score2048', userData.score2048 || '');
          localStorage.setItem('login', userData.login || '');
        }
      } else {
        console.log("Документ не существует");
      }

      push('/');
    } catch (error) {
      isLoggingInRef.current = false;
      if (!toast.isActive(toastIdRef.current)) {
        toastIdRef.current = toast.error('Неправильный логин или пароль');
      }
    }
  };

  const handleRegister = () => {
    push('/regi');
  };

  if (checkingAuth) return null;

  return (
    <div className={styles.auth}>
      <label>Авторизация</label>
      <div className={styles.form}>
        <Input
          id="login"
          label="Логин"
          type="text"
          setFormData={handleInput} />
        <Input
          id="password"
          label="Пароль"
          type="password"
          setFormData={handleInput} />
        <Button
          bgColor="#f5faf9"
          labelText="Войти"
          onClick={handleLogin} />
        <Button
          bgColor="linear-gradient(270deg, #f5faf9,#c7d0f0)"
          labelText="Зарегистрироваться"
          onClick={handleRegister} />
      </div>
      <ToastContainer autoClose={1500} />
    </div>
  );
}