import styles from "./Hero.module.css";

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.imageOverlay}></div>
            <div className={styles.content}>
                <span className={styles.badge}>Curadoria Exclusiva</span>
                <h2 className={styles.title}>
                    Descubra seu <br />
                    <span className={styles.whiteText}>próximo </span>
                    <span className={styles.grayText}>capítulo.</span>
                </h2>
                <p>
                    Mergulhe em histórias que transformam. Explore nossa seleção premium
                    de obras clássicas e contemporâneas.
                </p>
                <div className={styles.buttons}>
                    <a href="#catalogo" className={styles.primaryBtn}>
                        Explorar Catálogo
                    </a>
                    <a href="#promo" className={styles.secondaryBtn}>
                        Ver Promoções
                    </a>
                </div>
            </div>
        </section>
    );
}