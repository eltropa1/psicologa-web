import { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('¡Gracias por tu mensaje! Te contactaré pronto.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    });
  };

  return (
    <section className="contact" id="contacto">
      <div className="container">
        <div className="section-title">
          <h2>Contacto</h2>
          <p>Agenda tu primera cita o solicita más información</p>
        </div>
        <div className="contact-container">
          <div className="contact-info">
            <h3>Información de contacto</h3>
            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div>
                  <p><strong>Dirección:</strong></p>
                  <p>Calle Principal 123, Ciudad</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">📞</div>
                <div>
                  <p><strong>Teléfono:</strong></p>
                  <p>+34 123 456 789</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">✉️</div>
                <div>
                  <p><strong>Email:</strong></p>
                  <p>info@dramarialopez.com</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">🕒</div>
                <div>
                  <p><strong>Horario:</strong></p>
                  <p>Lunes a Viernes: 9:00 - 20:00</p>
                  <p>Sábados: 10:00 - 14:00</p>
                </div>
              </div>
            </div>
            <h3>Sígueme en redes sociales</h3>
            <div className="social-links">
              <a href="#">FB</a>
              <a href="#">IG</a>
              <a href="#">TW</a>
              <a href="#">LI</a>
            </div>
          </div>
          <div className="contact-form">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Nombre completo</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name"
                  className="form-control" 
                  value={formData.name}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  className="form-control" 
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Teléfono</label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone"
                  className="form-control" 
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="service">Servicio de interés</label>
                <select 
                  id="service" 
                  name="service"
                  className="form-control"
                  value={formData.service}
                  onChange={handleChange}
                >
                  <option value="">Selecciona un servicio</option>
                  <option value="individual">Terapia Individual</option>
                  <option value="pareja">Terapia de Pareja</option>
                  <option value="familiar">Terapia Familiar</option>
                  <option value="online">Terapia Online</option>
                  <option value="talleres">Talleres Grupales</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Mensaje</label>
                <textarea 
                  id="message" 
                  name="message"
                  className="form-control" 
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <button type="submit" className="submit-btn">Enviar mensaje</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;