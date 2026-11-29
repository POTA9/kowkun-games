// pages/_app.js
import '@/styles/globals.sass';
import { AuthProvider } from '@/context/AuthContext'; // Скорректируйте путь
import FirestoreUpdater from '@/context/FirestoreUpdater';  // Импортируйте компонент

function App({ Component, pageProps }) {
  return (
    <>
     <FirestoreUpdater /> {/* Используйте компонент здесь */}
      <AuthProvider>
        <Component {...pageProps} />
      </AuthProvider>
    </>
  );
}

export default App;