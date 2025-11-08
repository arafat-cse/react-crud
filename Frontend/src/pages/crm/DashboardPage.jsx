import { Link } from 'react-router-dom';

const statusCards = ['Drafts', 'Scheduled', 'Published'];

const DashboardPage = () => {
  return (
    <section className="dashboard">
      <header className="dashboard__hero">
        <p className="dashboard__eyebrow">CRM Overview</p>
        <h1>Dashboard</h1>
        <p>Track content performance, review pending drafts, and jump into the workflows that matter most.</p>
        <div className="dashboard__actions">
          <Link to="/crm/add-post" className="btn-primary">
            New Post
          </Link>
          <Link to="/posts" className="btn-outline">
            View Published
          </Link>
        </div>
      </header>

      <div className="dashboard__grid">
        {statusCards.map((status) => (
          <article key={status} className="dashboard-card">
            <p className="dashboard-card__eyebrow">{status}</p>
            <p className="dashboard-card__value">0</p>
            <p className="dashboard-card__help">Hook this up to the API service to fetch live data.</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default DashboardPage;
