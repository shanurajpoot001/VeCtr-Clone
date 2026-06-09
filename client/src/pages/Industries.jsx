import { Link } from 'react-router-dom';
import ScrollIndicator from '../components/ScrollIndicator';
import ScrollReveal from '../components/ScrollReveal';
import { industries } from '../data/content';

export default function Industries() {
  return (
    <div className="pt-24">
      <section className="min-h-[70vh] flex flex-col justify-center px-6 py-16">
        <div className="max-w-7xl mx-auto w-full">
          <ScrollReveal direction="left">
            <h1 className="section-heading mb-8">
              Staffing the World&apos;s
              <br />
              Critical Systems
            </h1>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={150}>
            <p className="text-lg text-gray-600 max-w-xl ml-auto text-right leading-relaxed">
              We specialize in high-stakes environments: Nuclear Power, Gas Turbines, Data Centers,
              and Semiconductors.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={300} direction="up">
            <div className="mt-12">
              <ScrollIndicator targetId="industries-list" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section id="industries-list" className="px-6 py-24">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal direction="up">
            <h2 className="text-3xl font-bold mb-12">Our Industries</h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {industries.map((ind, i) => (
              <ScrollReveal key={ind.name} delay={i * 100} direction="up">
                <div className="bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full">
                  <span className="text-xs font-bold tracking-widest uppercase text-vectr-accent">
                    {ind.name}
                  </span>
                  <h3 className="text-xl font-bold mt-2 mb-6">{ind.title}</h3>
                  <ul className="grid grid-cols-2 gap-2">
                    {ind.roles.map((role) => (
                      <li key={role} className="text-sm text-gray-600 flex items-center gap-2">
                        <span className="w-1 h-1 bg-gray-400 rounded-full flex-shrink-0" />
                        {role}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 text-center">
        <ScrollReveal direction="scale">
          <p className="text-2xl font-semibold text-gray-700 mb-8">
            Staff your outage with fast response, and crews you can rely on.
          </p>
          <Link to="/request-crew" className="btn-dark inline-block">
            Request Crews
          </Link>
        </ScrollReveal>
      </section>
    </div>
  );
}
