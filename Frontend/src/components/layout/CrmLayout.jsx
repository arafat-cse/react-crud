import { Link, Outlet } from 'react-router-dom';

const crmLinks = [
  { label: 'Dashboard', to: '/crm' },
  { label: 'Add Post', to: '/crm/add-post' },
  { label: 'Back to Public Site', to: '/' },
];

const CrmLayout = () => {
  return (
    <div className="crm-layout">
      <aside className="crm-layout__sidebar">
        <p className="crm-layout__title">CRM Panel</p>
        <nav className="crm-layout__nav">
          {crmLinks.map((link) => (
            <Link key={link.to} to={link.to}>
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>

      <main className="crm-layout__main">
        <Outlet />
      </main>
    </div>
  );
};

export default CrmLayout;
