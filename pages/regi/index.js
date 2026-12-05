import { useRouter } from 'next/router';
import { auth, user } from '@/pages/firebase';
import { createUserWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import { useEffect, useState, useRef } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import styles from './Regi.module.sass';
import { setDoc, doc } from "firebase/firestore";
import 'react-toastify/dist/ReactToastify.css';

export default function Regi() {
  const { push } = useRouter();
  const [formData, setFormData] = useState({});
  const [isToastVisible, setIsToastVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const isRegisteringRef = useRef(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser && !isRegisteringRef.current) {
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

  const handleRegister = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    if (!formData.login || !formData.password || !formData.confirmPassword) {
      displayToast('Пожалуйста, заполните все поля.');
      setIsSubmitting(false);
      return;
    }

    if (formData.login.length < 3 || formData.login.length > 10) {
      displayToast('Логин должен содержать от 3 до 10 символов.');
      setIsSubmitting(false);
      return;
    }

    if (formData.password.length < 6 || formData.password.length > 20) {
      displayToast('Пароль должен содержать от 6 до 20 символов.');
      setIsSubmitting(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      displayToast('Пароли не совпадают');
      setIsSubmitting(false);
      return;
    }

    isRegisteringRef.current = true;

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, `${formData.login}@example.com`, formData.password);
      const uid = userCredential.user.uid;

      // Очищаем localStorage при регистрации
      if (typeof window !== 'undefined') {
        localStorage.s = '';
        localStorage.sud = '';
        localStorage.t = '';
        localStorage.record = '';
        localStorage.score2048 = ''; 

        const userData = {
          uid: uid,
          login: formData.login,
          s: localStorage.s,
          sud: localStorage.sud,
          t: localStorage.t,
          record: localStorage.record,
          score2048: localStorage.score2048
        };
        localStorage.login = formData.login;

        await setDoc(doc(user, "user", uid), userData);
      }

      push('/');
    } catch (error) {
      isRegisteringRef.current = false;
      let errorMessage = 'Ошибка при регистрации';
      if (error.code === 'auth/email-already-in-use') {
        errorMessage = 'Такой пользователь уже существует';
      } else if (error.code === 'resource-exhausted') {
        errorMessage = 'Достигнут предел использования ресурсов. Попробуйте позже.';
      }
      displayToast(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const displayToast = (message) => {
    if (!isToastVisible) {
      toast.error(message);
      setIsToastVisible(true);
    }
  };

  const handleToastClose = () => {
    setIsToastVisible(false);
  };

  if (checkingAuth) return null;

  return (
    <div className={styles.reg}>
      <label className={styles.regLabel}>Регистрация</label>
      <form className={styles.form} onSubmit={handleRegister}>
        <Input
          id='login'
          label='Придумайте логин'
          setFormData={handleInput}
        />
        <Input
          id='password'
          label='Придумайте пароль'
          type='password'
          setFormData={handleInput}
        />
        <Input
          id='confirmPassword'
          label='Повторите пароль'
          type='password'
          setFormData={handleInput}
        />

        <Button
          bgColor='#f5faf9'
          labelText='Зарегистрироваться'
          type="submit"
          disabled={isSubmitting}
        />
        <Button
          bgColor='linear-gradient(270deg, #f5faf9,#c7d0f0)'
          labelText='Войти'
          onClick={() => push('/auth')}
        />
      </form>
      <ToastContainer closeButton onClose={handleToastClose} autoClose={1500} />
    </div>
  );
}