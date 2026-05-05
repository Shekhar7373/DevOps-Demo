import {
  ArrowRight,
  CheckCircle2,
  CloudUpload,
  Code2,
  Github,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import './styles.css';

const pipelineSteps = [
  {
    icon: Github,
    title: 'GitHub Repository',
    copy: 'Source code, commits, and workflow files live together in one clean project.',
  },
  {
    icon: ShieldCheck,
    title: 'CI Build Check',
    copy: 'Every push installs dependencies, lints the app, and verifies the production build.',
  },
  {
    icon: CloudUpload,
    title: 'Vercel Deployment',
    copy: 'Main branch changes can deploy automatically through the included deploy workflow.',
  },
];

const projects = ['Responsive landing page', 'React component layout', 'Automated CI/CD pipeline'];

export default function App() {
  return (
    <main className="page-shell">
      <section className="hero-section">
        <div className="hero-content">
          <p className="eyebrow">
            <Sparkles size={16} aria-hidden="true" />
            Simple DevOps Demo
          </p>
          <h1>Portfolio Website with CI/CD</h1>
          <p className="hero-copy">
            A small React landing page built for demonstrating GitHub, automated build checks,
            and continuous deployment to Vercel.
          </p>
          <div className="hero-actions" aria-label="Primary actions">
            <a className="primary-button" href="#pipeline">
              View Pipeline
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="secondary-button" href="#manual-steps">
              Manual Steps
            </a>
          </div>
        </div>

        <div className="terminal-panel" aria-label="Deployment pipeline summary">
          <div className="terminal-bar">
            <span />
            <span />
            <span />
          </div>
          <pre>{`git push origin main
> npm ci
> npm run lint
> npm run build
> vercel deploy --prod`}</pre>
        </div>
      </section>

      <section id="pipeline" className="content-band">
        <div className="section-heading">
          <p className="eyebrow">What This Demonstrates</p>
          <h2>Complete CI/CD flow in one small project</h2>
        </div>
        <div className="pipeline-grid">
          {pipelineSteps.map((step) => {
            const Icon = step.icon;
            return (
              <article className="pipeline-card" key={step.title}>
                <div className="icon-tile">
                  <Icon size={24} aria-hidden="true" />
                </div>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="profile-section">
        <div>
          <p className="eyebrow">Portfolio Content</p>
          <h2>Clean enough for a demo, real enough to deploy</h2>
          <p>
            Use this page as your project output in a DevOps presentation. Replace the name,
            skills, and links with your own details after the pipeline is working.
          </p>
        </div>
        <ul className="feature-list">
          {projects.map((item) => (
            <li key={item}>
              <CheckCircle2 size={20} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section id="manual-steps" className="content-band steps-band">
        <div className="section-heading">
          <p className="eyebrow">Setup Notes</p>
          <h2>Manual steps stay outside the code</h2>
        </div>
        <div className="manual-grid">
          <div>
            <Code2 size={28} aria-hidden="true" />
            <h3>Local work</h3>
            <p>Install dependencies, run the app, and push the repository to GitHub.</p>
          </div>
          <div>
            <Github size={28} aria-hidden="true" />
            <h3>GitHub</h3>
            <p>Create the remote repository and confirm Actions are enabled.</p>
          </div>
          <div>
            <CloudUpload size={28} aria-hidden="true" />
            <h3>Vercel</h3>
            <p>Connect the repo or add Vercel secrets for the GitHub Actions deploy workflow.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
