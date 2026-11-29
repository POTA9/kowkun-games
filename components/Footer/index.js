// Альтернативный index.js (минималистичный)
import styles from './Footer.module.sass'

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.content}>
                <p className={styles.copyright}>
                    © 2024 – {new Date().getFullYear()} Kowkun
                </p>
                <p className={styles.tagline}>
                    Создано с ❤️ для игроков
                </p>
            </div>
        </footer>
    )
}