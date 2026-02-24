// src/components/Catalog.jsx
import BookCard from "/src/BookCard/BookCard.jsx";
import styles from "./Catalog.module.css";

const livros = [
    {
        titulo: "Mortal Kombat II",
        categoria: " Ação/Aventura",
        capa:
            "https://preview.redd.it/new-poster-for-mortal-kombat-ii-v0-7rzv9vubc1mf1.jpeg?auto=webp&s=da7b3ef69dd85568d763a4c576c8e16866349d1e",
    },
    {
        titulo: "Panico 7",
        categoria: "Terror/Mistério",
        capa:
            "https://i.redd.it/orxyx5ovy8yf1.jpeg",
    },
    {
        titulo: "As Crônicas de Nárnia",
        categoria: " Fantasia/Aventura",
        capa:
            "https://upload.wikimedia.org/wikipedia/pt/1/10/The_Chronicles_of_Narnia_-_The_Lion%2C_the_Witch_and_the_Wardrobe.jpg",
    },
    {
        titulo: "Superman",
        categoria: "Ação/Ficção científica",
        capa:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyZdjDPCLAOA46uHBNh09GkPCh1-tRDJpLAg&s",
    },
    {
        titulo: "Mario Bros. O filme",
        categoria: "Aventura/comédia   ",
        capa:
            "https://ingresso-a.akamaihd.net/prd/img/movie/super-mario-bros/b7bd9bb8-f131-44dd-8082-667078bf2b22.jpg",
    },
    {
        titulo: "Era uma vez em... Hollywood",
        categoria: "Comédia",
        capa:
            "https://upload.wikimedia.org/wikipedia/pt/a/a6/Once_Upon_a_Time_in_Hollywood_poster.png",
    },
    {
        titulo: "Os oito odiados",
        categoria: "Ação/suspense",
        capa:
            "https://m.media-amazon.com/images/S/pv-target-images/9c4d2d3282948693d7f2747e9c6c15f8f7a24ae27b9a98a723e1a20d330d8b5c.png",
    },
    {
        titulo: "7 Homens e um destino",
        categoria: "Ação",
        capa:
            "https://play-lh.googleusercontent.com/YePPMgrut0PfffibDbfCBlz1XJGlsV9nhbX51qnF1xV4tC9v0mgidos_RTl9TzYhzW8",
    },
];

export default function Catalog() {
    return (
        <section id="catalogo" className={styles.catalog}>
            <div className={styles.header}>
                <h2>Destaques da Semana</h2>
                <select className={styles.sortSelect} aria-label="Ordenar por">
                    <option value="relevancia">Relevância</option>
                    <option value="mais-vendidos">Mais vendidos</option>
                    <option value="lancamentos">Lançamentos</option>
                    <option value="promocoes">Promoções</option>
                </select>
            </div>

            <div className={styles.grid}>
                {livros.map((livro, idx) => (
                    <BookCard key={idx} {...livro} />
                ))}
            </div>

            <div className={styles.ctaWrapper}>
                <button className={styles.ctaBtn}>Ver catálogo completo</button>
            </div>
        </section>
    );
}