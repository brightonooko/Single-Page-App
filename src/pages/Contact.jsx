import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, Send, Trash2 } from 'lucide-react';
import { useAppContext } from '../AppContext';

function Contact() {
  const {
    selectedServices,
    removeService,
    clearServices,
    totalCost,
    messages,
    addMessage,
    clearMessages,
  } = useAppContext();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const nextErrors = {};
    if (!name.trim()) nextErrors.name = 'Name is required.';
    if (!email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!email.includes('@') || !email.includes('.')) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please write at least 10 characters about your project.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(false);
      return;
    }

    addMessage({
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      services: selectedServices.map((item) => item.title),
      total: totalCost,
      date: new Date().toLocaleDateString(),
    });

    setErrors({});
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
    clearServices();
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1>Contact Us</h1>
        <p>
          Send us a note about what you want to build. Any services you selected
          on Home or Services are automatically included below.
        </p>
      </div>

      <div className="contact-grid">
        <div className="card">
          {submitted && (
            <div className="success-msg">
              Message sent! Thanks for reaching out, we will reply within 1-2
              business days.
            </div>
          )}

          <div className="selected-box">
            <div className="selected-box-title">
              Selected Services ({selectedServices.length})
              {selectedServices.length > 0 && ` • Est. $${totalCost}`}
            </div>

            {selectedServices.length === 0 ? (
              <p style={{ fontSize: '0.88rem' }}>
                No services selected yet.{' '}
                <Link to="/services" className="text-link">
                  Browse Services
                </Link>
              </p>
            ) : (
              <div className="selected-tags">
                {selectedServices.map((service) => (
                  <span key={service.id} className="service-tag">
                    {service.title} (${service.price})
                    <button
                      type="button"
                      onClick={() => removeService(service.id)}
                      aria-label={`Remove ${service.title}`}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors({ ...errors, name: '' });
                  }}
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({ ...errors, email: '' });
                  }}
                />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="message">Project Details</label>
              <textarea
                id="message"
                placeholder="Tell us about your timeline, goals, or existing site..."
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors({ ...errors, message: '' });
                }}
              />
              {errors.message && (
                <span className="field-error">{errors.message}</span>
              )}
            </div>

            <button type="submit" className="btn btn-primary">
              Send Message
              <Send size={15} />
            </button>
          </form>
        </div>

        <div className="sidebar-stack">
          <div className="card">
            <h3>Contact Info</h3>
            <div className="info-list">
              <div className="info-row">
                <Mail size={16} className="info-icon" />
                <span>hello@brightweb.io</span>
              </div>
              <div className="info-row">
                <Phone size={16} className="info-icon" />
                <span>(555) 234-5678</span>
              </div>
              <div className="info-row">
                <MapPin size={16} className="info-icon" />
                <span>Austin, TX</span>
              </div>
              <div className="info-row">
                <Clock size={16} className="info-icon" />
                <span>Mon - Fri, 9:00 AM - 5:00 PM</span>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="sent-header">
              <h3>Sent Messages ({messages.length})</h3>
              {messages.length > 0 && (
                <button
                  type="button"
                  className="clear-link"
                  onClick={clearMessages}
                >
                  <Trash2 size={14} /> Clear
                </button>
              )}
            </div>

            {messages.length === 0 ? (
              <p style={{ marginTop: '6px' }}>
                Messages you submit will stay saved here across pages and reloads.
              </p>
            ) : (
              messages.map((item) => (
                <div key={item.id} className="sent-item">
                  <strong>
                    {item.name} ({item.date})
                  </strong>
                  <p>{item.message}</p>
                  {item.services.length > 0 && (
                    <p style={{ fontSize: '0.82rem', marginTop: '4px' }}>
                      Services: {item.services.join(', ')} (${item.total})
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
