import './Hero.css';

function Hero() {
  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" id="inicio">
      <div className="container">
        <h1>Bienvenido a un espacio de crecimiento y bienestar</h1>
        <p>Te ayudo a superar tus desafíos emocionales y a encontrar el equilibrio mental que necesitas para una vida plena.</p>
        <a onClick={() => handleScroll('contacto')} className="btn">Solicitar cita</a>
      </div>
    </section>
  );
}

export default Hero;