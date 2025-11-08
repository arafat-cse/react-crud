import { Link, Outlet } from "react-router-dom";

// ... (অন্যান্য সব .jsx ইমপোর্টেও যোগ করুন)
const PublicLayout = () => {
  return (
    <div>
      <nav>
        <strong>Public Navigation:</strong>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>
     <main>
        <Outlet />
      </main>
    </div>
  );
};
export default PublicLayout;