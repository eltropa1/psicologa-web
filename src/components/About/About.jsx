import './About.css';

function About() {
  return (
    <section id="sobre-mi">
      <div className="container">
        <div className="section-title">
          <h2>Sobre Mí</h2>
          <p>Conoce a la profesional que te acompañará en tu proceso de crecimiento personal</p>
        </div>
        <div className="about-content">
          <div className="about-img">
            <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" alt="Dra. María López" />
          </div>
          <div className="about-text">
            <h3>Dra. María López - Psicóloga Clínica</h3>
            <p>Soy psicóloga clínica con más de 10 años de experiencia ayudando a personas a superar sus dificultades emocionales y a mejorar su calidad de vida. Me especializo en terapia cognitivo-conductual y tengo formación en mindfulness y técnicas de relajación.</p>
            <p>Mi enfoque terapéutico se centra en crear un espacio seguro y de confianza donde podamos trabajar juntos para identificar y superar los obstáculos que te impiden alcanzar tu bienestar emocional.</p>
            <p>Creo firmemente en la capacidad de cada persona para crecer y transformarse, y mi labor es acompañarte en ese proceso con las herramientas y el apoyo profesional que necesitas.</p>
            <a href="#contacto" className="btn about-btn">Conoce más sobre mi enfoque</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;