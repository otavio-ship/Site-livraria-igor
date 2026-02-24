// src/components/BookCard.jsx
import styles from "./BookCard.module.css";

export default function BookCard({ titulo, autor, categoria, capa }) {
    return (
        <div className={styles.card}>
            <div className={styles.coverWrapper}>
                <img
                    className={styles.cover}
                    src={capa}
                    alt={`Capa do livro ${titulo}`}
                    loading="lazy"
                />
                <button className={styles.detailsBtn}>Ver detalhes</button>
            </div>
            <div className={styles.info}>
                <span className={styles.category}>{categoria}</span>
                <h3>{titulo}</h3>
                <p>{autor}</p>
            </div>
        </div>
    );
}