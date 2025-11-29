import './Footer.css';

function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <div className="footer-col">
            <h3>Dra. María López</h3>
            <p>Psicóloga clínica especializada en terapia cognitivo-conductual, mindfulness y bienestar emocional.</p>
          </div>
          <div className="footer-col">
            <h3>Enlaces rápidos</h3>
            <a href="#inicio">Inicio</a>
            <a href="#sobre-mi">Sobre Mí</a>
            <a href="#servicios">Servicios</a>
            <a href="#testimonios">Testimonios</a>
            <a href="#contacto">Contacto</a>
          </div>
          <div className="footer-col">
            <h3>Servicios</h3>
            <a href="#servicios">Terapia Individual</a>
            <a href="#servicios">Terapia de Pareja</a>
            <a href="#servicios">Terapia Familiar</a>
            <a href="#servicios">Terapia Online</a>
            <a href="#servicios">Talleres Grupales</a>
          </div>
        </div>
        <div className="copyright">
          <p>&copy; 2023 Dra. María López - Psicóloga Clínica. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;