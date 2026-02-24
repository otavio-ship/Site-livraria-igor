// src/App.jsx
import Header from "./components/Header/Header.jsx";
import Hero from "./components/Hero/Hero.jsx";
import Catalog from "./components/Catalog/Catalog.jsx";
import Footer from "./components/Footer/Footer.jsx";
import "./app.css";
export default function App() {

    return (
        <>
            <Header />
            <Hero />
            <Catalog />
            <Footer />
        </>
    );
}