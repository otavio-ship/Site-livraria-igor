// src/components/Header.jsx
import styles from "./Header.module.css";

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.logoSection}>
                <h1>BOOK PLUS</h1>
            </div>
            <input
                type="text"
                placeholder="Encontre sua próxima leitura..."
                className={styles.searchInput}
            />
            <nav className={styles.nav}>
                <a href="#">Catálogo</a>
                <a href="#">Lançamentos</a>
                <a href="#">Mais Vendidos</a>
            </nav>
            <button className={styles.loginButton}>Login Admin</button>
        </header>
    );
}