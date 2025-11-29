import './Header.css';

function Header() {
  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header>
      <div className="container nav-container">
        <div className="logo">Dra. <span>María López</span></div>
        <nav>
          <ul>
            <li><a onClick={() => handleScroll('inicio')}>Inicio</a></li>
            <li><a onClick={() => handleScroll('sobre-mi')}>Sobre Mí</a></li>
            <li><a onClick={() => handleScroll('servicios')}>Servicios</a></li>
            <li><a onClick={() => handleScroll('testimonios')}>Testimonios</a></li>
            <li><a onClick={() => handleScroll('contacto')}>Contacto</a></li>
          </ul>
        </nav>
        <div className="mobile-menu">☰</div>
      </div>
    </header>
  );
}

export default Header;