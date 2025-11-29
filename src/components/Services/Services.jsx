import './Services.css';

function Services() {
  const services = [
    {
      icon: "🧠",
      title: "Terapia Individual",
      description: "Sesiones personalizadas para abordar problemas de ansiedad, depresión, estrés, trauma, autoestima y otros desafíos emocionales."
    },
    {
      icon: "👥",
      title: "Terapia de Pareja",
      description: "Espacio para mejorar la comunicación, resolver conflictos y fortalecer el vínculo emocional en la relación."
    },
    {
      icon: "🧘‍♀️",
      title: "Mindfulness y Relajación",
      description: "Técnicas para reducir el estrés, aumentar la conciencia plena y mejorar tu bienestar emocional general."
    },
    {
      icon: "📞",
      title: "Terapia Online",
      description: "Sesiones virtuales para ofrecerte flexibilidad y accesibilidad sin comprometer la calidad del tratamiento."
    },
    {
      icon: "🎯",
      title: "Talleres Grupales",
      description: "Espacios de aprendizaje y crecimiento en grupo sobre temas específicos como manejo de ansiedad o desarrollo personal."
    },
    {
      icon: "👨‍👩‍👧‍👦",
      title: "Terapia Familiar",
      description: "Intervención para mejorar la dinámica familiar, resolver conflictos y fortalecer los vínculos entre sus miembros."
    }
  ];

  return (
    <section className="services" id="servicios">
      <div className="container">
        <div className="section-title">
          <h2>Mis Servicios</h2>
          <p>Ofrezco diferentes modalidades de terapia adaptadas a tus necesidades específicas</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;