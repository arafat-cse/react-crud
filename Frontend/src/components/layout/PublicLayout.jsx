import { Link, Outlet } from 'react-router-dom';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Posts', to: '/posts' },
  { label: 'CRM', to: '/crm' },
];

const PublicLayout = () => {
  return (
    <div className="public-layout">
      <header className="public-header">
        <div className="public-header__brand">
          <Link to="/">React CRUD</Link>
        </div>
        <nav className="public-header__nav">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to}>
              {link.label}
            </Link>
          ))}
        </nav>
      </header>

      <main className="public-main">
        <Outlet />
      </main>

      <footer className="public-footer">
        © {new Date().getFullYear()} React CRUD Project. Build fast, stay organized.
      </footer>
    </div>
  );
};

export default PublicLayout;
