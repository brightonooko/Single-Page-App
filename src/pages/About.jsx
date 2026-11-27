import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const teamMembers = [
  {
    initials: 'AC',
    name: 'Alex Carter',
    role: 'Frontend Developer',
    bio: 'Builds React single-page apps, responsive CSS layouts, and clean UI components.',
  },
  {
    initials: 'MP',
    name: 'Maya Patel',
    role: 'UI / UX Designer',
    bio: 'Designs clean wireframes, landing pages, and intuitive user flows.',
  },
  {
    initials: 'JL',
    name: 'Jordan Lee',
    role: 'Web & SEO Specialist',
    bio: 'Handles page performance, search optimization, and cloud deployments.',
  },
];

const steps = [
  {
    number: 'Step 1',
    title: 'Plan & Scope',
    text: 'We talk through your goals, required pages, and budget so everything is clear upfront.',
  },
  {
    number: 'Step 2',
    title: 'Design & Build',
    text: 'We design the layout and build your site in React with clean, maintainable code.',
  },
  {
    number: 'Step 3',
    title: 'Test & Launch',
    text: 'We test mobile layouts, links, and forms, then deploy live on Vercel or Netlify.',
  },
];

function About() {
  return (
    <div className="container">
      <div className="page-header">
        <h1>About BrightWeb</h1>
        <p>
          We are a small team of developers and designers focused on building
          fast, reliable websites without unnecessary complexity.
        </p>
      </div>

      <div className="about-story">
        <div>
          <p>
            BrightWeb started in 2023 to help startups and local businesses get
            online quickly without getting stuck in slow agency processes.
          </p>
          <p>
            We focus on modern React frontends, clean styling, and zero-hassle
            deployments on Vercel and Netlify.
          </p>
        </div>
        <div>
          <p>
            Our approach is simple: clear visual hierarchy, fast client-side
            navigation, and code your team can easily extend later.
          </p>
          <p>
            From a single landing page to a multi-view React app, we work closely
            with you from kickoff to launch day.
          </p>
        </div>
      </div>

      <div className="stats-row">
        <div className="card stat-card">
          <div className="stat-number">25+</div>
          <p>Websites Delivered</p>
        </div>
        <div className="card stat-card">
          <div className="stat-number">3 Years</div>
          <p>Building for the Web</p>
        </div>
        <div className="card stat-card">
          <div className="stat-number">100%</div>
          <p>Mobile Responsive</p>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-header">
          <div>
            <h2>Meet the Team</h2>
            <p>The people working directly on your project.</p>
          </div>
        </div>
        <div className="grid-3">
          {teamMembers.map((member) => (
            <div key={member.name} className="card card-hover">
              <div className="avatar">{member.initials}</div>
              <h3>{member.name}</h3>
              <div className="role-text">{member.role}</div>
              <p>{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-header">
          <div>
            <h2>How We Work</h2>
            <p>Our simple three-step workflow from idea to launch.</p>
          </div>
        </div>
        <div className="grid-3">
          {steps.map((step) => (
            <div key={step.number} className="card">
              <div className="step-num">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '32px' }}>
          <Link to="/services" className="btn btn-primary">
            Explore Our Services
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default About;
