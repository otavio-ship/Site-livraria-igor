import './Nav.module.css';

function Navbar() {
    return (
        <nav className="navbar">
            <div className="logo">Logo</div>
            <ul className="nav-links">
                <li><a href="#home">Início</a></li>
                <li><a href="#about">Sobre</a></li>
                <li><a href="#services">Serviços</a></li>
                <li><a href="#contact">Contato</a></li>
            </ul>
        </nav>
    );
}

export default Navbar;
