import { Link } from 'react-router-dom';

const featureCards = [
  {
    title: 'Create Post',
    description: 'Quickly add a new article or announcement for your audience.',
    action: { label: 'Add Post', to: '/crm/add-post' },
  },
  {
    title: 'Browse Posts',
    description: 'Review everything that is currently published on the site.',
    action: { label: 'View Posts', to: '/posts' },
  },
  {
    title: 'CRM Dashboard',
    description: 'Jump directly into the CRM dashboard to manage content.',
    action: { label: 'Open Dashboard', to: '/crm' },
  },
];

const HomePage = () => {
  return (
    <section className="home">
      <div className="home-hero">
        <span className="home-hero__pill">Welcome back</span>
        <h1 className="home-hero__title">Publish faster with the React CRUD toolkit</h1>
        <p className="home-hero__lead">
          Use the quick actions below to jump into the right workflow. Keep frequently used buttons, inputs, and
          error messages together so every page across the project feels consistent.
        </p>
        <div className="home-hero__actions">
          <Link to="/posts" className="btn-primary">
            See Posts
          </Link>
          <Link to="/crm/add-post" className="btn-outline">
            Add Post
          </Link>
        </div>
      </div>

      <div className="home-grid">
        {featureCards.map((card) => (
          <article key={card.title} className="home-card">
            <h2 className="home-card__title">{card.title}</h2>
            <p className="home-card__description">{card.description}</p>
            <Link to={card.action.to} className="home-card__action">
              {card.action.label}
            </Link>
          </article>
        ))}
      </div>

      <div className="home-palette">
        <div>
          <h3>Quick Command Palette</h3>
          <p>Store snippets like button states, input validation messages, and error banners here.</p>
        </div>

        <div className="palette-grid">
          <div className="palette-section">
            <label>Primary Button</label>
            <button className="btn-primary w-full">Publish Now</button>
          </div>
          <div className="palette-section">
            <label>Input Example</label>
            <input type="text" placeholder="Post title" className="palette-input" />
          </div>
          <div className="palette-section">
            <label>Error Message</label>
            <p className="palette-error">Title is required and must be at least 10 characters long.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomePage;
