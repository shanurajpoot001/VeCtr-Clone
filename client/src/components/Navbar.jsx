import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { to: '/industries', label: 'Our Industries' },
  { to: '/our-mission', label: 'Our Mission' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || pathname !== '/' ? 'navbar-scrolled py-3' : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`nav-link ${pathname === item.to ? 'is-active' : 'hover:text-gray-600'}`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Link
          to="/"
          className="absolute left-1/2 -translate-x-1/2 transition-transform duration-300 hover:scale-105"
        >
          <span className="text-2xl font-black tracking-tight text-gray-900">VECTR</span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            to="/apply"
            className={`btn-light text-xs ${pathname === '/apply' ? 'ring-2 ring-gray-400' : ''}`}
          >
            Apply
          </Link>
          <Link
            to="/request-crew"
            className={`btn-dark text-xs ${pathname === '/request-crew' ? 'ring-2 ring-gray-600' : ''}`}
          >
            Request Crews
          </Link>
        </div>
      </nav>
    </header>
  );
}
