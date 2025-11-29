import './Testimonials.css';

function Testimonials() {
  const testimonials = [
    {
      text: "\"La Dra. López me ayudó a superar una crisis de ansiedad que llevaba arrastrando años. Sus técnicas y su acompañamiento fueron fundamentales para recuperar el control de mi vida.\"",
      name: "Ana G.",
      role: "Paciente desde 2021",
      image: "https://randomuser.me/api/portraits/women/32.jpg"
    },
    {
      text: "\"Gracias a la terapia de pareja, mi esposo y yo hemos aprendido a comunicarnos mejor y hemos fortalecido nuestra relación. La Dra. López nos dio las herramientas que necesitábamos.\"",
      name: "Laura M.",
      role: "Paciente desde 2022", 
      image: "https://randomuser.me/api/portraits/women/44.jpg"
    }
  ];

  return (
    <section id="testimonios">
      <div className="container">
        <div className="section-title">
          <h2>Testimonios</h2>
          <p>Lo que dicen mis pacientes sobre su experiencia en terapia</p>
        </div>
        <div className="testimonials-container">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial">
              <p className="testimonial-text">{testimonial.text}</p>
              <div className="testimonial-author">
                <div className="author-img">
                  <img src={testimonial.image} alt={testimonial.name} />
                </div>
                <div className="author-info">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;