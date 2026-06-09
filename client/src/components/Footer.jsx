import { Link } from 'react-router-dom';
import ScrollReveal from './ScrollReveal';

const footerLinks = [
  { to: '/industries', label: 'Our Industries' },
  { to: '/our-mission', label: 'Our Mission' },
  { to: '/apply', label: 'Apply' },
];

export default function Footer() {
  return (
    <footer className="bg-vectr-navy text-white">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {footerLinks.map((link, i) => (
            <ScrollReveal key={link.to} delay={i * 100} direction="up">
              <Link
                to={link.to}
                className="group flex items-center justify-between border border-white/20 rounded-lg p-8 hover:bg-white/5 hover:border-white/40 transition-all duration-300"
              >
                <span className="text-2xl font-semibold">{link.label}</span>
                <span className="text-vectr-accent text-xl group-hover:translate-x-2 transition-transform duration-300">
                  →
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal direction="scale">
          <div className="text-center mb-12">
            <span className="text-[12vw] md:text-[10rem] font-black tracking-tighter leading-none opacity-90">
              VECTR
            </span>
          </div>
        </ScrollReveal>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
          <span>© 2026 Vectr, Inc.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              ToS
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
