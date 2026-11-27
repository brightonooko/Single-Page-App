import { Link } from 'react-router-dom';
import { ArrowRight, Check, Plus, Zap, Smartphone, Code2 } from 'lucide-react';
import { services } from '../servicesData';
import { useAppContext } from '../AppContext';

const recentProjects = [
  {
    title: 'GreenLeaf Cafe',
    summary: 'Responsive website and online menu for a neighborhood coffee shop.',
    tags: ['React', 'CSS', 'Netlify'],
  },
  {
    title: 'TaskFlow Board',
    summary: 'Simple project tracker web app with instant page switching and dark mode.',
    tags: ['React Router', 'Context API', 'Vite'],
  },
  {
    title: 'PeakFit Studio',
    summary: 'Class schedule landing page and membership inquiry form for a local gym.',
    tags: ['UI Design', 'SEO', 'Vercel'],
  },
];

function Home() {
  const { isSelected, toggleService } = useAppContext();
  const featuredServices = services.slice(0, 3);

  return (
    <div>
      <section className="hero">
        <div className="container">
          <span className="hero-badge">Web Design &amp; React Development</span>
          <h1>We Build Clean, Fast Websites</h1>
          <p>
            BrightWeb is a small web studio helping startups and local businesses
            launch responsive websites and modern React single-page apps.
          </p>
          <div className="hero-buttons">
            <Link to="/services" className="btn btn-primary">
              View Services
              <ArrowRight size={16} />
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Why Work With Us</h2>
              <p>Simple process, readable code, and dependable launches.</p>
            </div>
          </div>

          <div className="grid-3">
            <div className="card">
              <div className="icon-box">
                <Zap size={19} />
              </div>
              <h3>Fast Navigation</h3>
              <p>
                Built as a React single-page app so moving between views happens
                instantly without full browser reloads.
              </p>
            </div>
            <div className="card">
              <div className="icon-box">
                <Smartphone size={19} />
              </div>
              <h3>Mobile Responsive</h3>
              <p>
                Every layout adapts smoothly across phones, tablets, and desktops
                so visitors always get a clean experience.
              </p>
            </div>
            <div className="card">
              <div className="icon-box">
                <Code2 size={19} />
              </div>
              <h3>Easy to Maintain</h3>
              <p>
                Clean React components and straightforward CSS make future edits
                and handoffs painless.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Popular Services</h2>
              <p>Add services to your quote and carry them right into Contact.</p>
            </div>
            <Link to="/services" className="text-link">
              View all services →
            </Link>
          </div>

          <div className="grid-3">
            {featuredServices.map((service) => {
              const added = isSelected(service.id);
              return (
                <div
                  key={service.id}
                  className={`card card-hover ${added ? 'card-selected' : ''}`}
                >
                  <div className="service-top">
                    <span className="category-tag">{service.category}</span>
                    <span className="timeline-text">{service.timeline}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p style={{ marginBottom: '18px' }}>{service.description}</p>
                  <div className="service-footer">
                    <span className="price">${service.price}</span>
                    <button
                      type="button"
                      className={`btn btn-small ${added ? 'btn-selected' : 'btn-primary'}`}
                      onClick={() => toggleService(service)}
                    >
                      {added ? (
                        <>
                          <Check size={14} /> Added
                        </>
                      ) : (
                        <>
                          <Plus size={14} /> Add to Quote
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Recent Projects</h2>
              <p>A few recent builds we shipped for small teams.</p>
            </div>
          </div>

          <div className="grid-3">
            {recentProjects.map((project) => (
              <div key={project.title} className="card card-hover">
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-box">
            <h2>Ready to start your project?</h2>
            <p>
              Tell us what you are building and we will reply with a clear plan
              and timeline within 1-2 business days.
            </p>
            <Link to="/contact" className="btn btn-light">
              Get in Touch
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
