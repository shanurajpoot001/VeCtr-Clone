import { Link } from 'react-router-dom';
import ScrollIndicator from '../components/ScrollIndicator';
import ScrollReveal from '../components/ScrollReveal';
import { missionSections } from '../data/content';

export default function OurMission() {
  return (
    <div className="pt-24">
      <section className="min-h-[70vh] flex flex-col justify-center px-6 py-16">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
          <ScrollReveal direction="left">
            <h1 className="section-heading">Operational Velocity</h1>
            <div className="mt-12">
              <ScrollIndicator targetId="mission-content" />
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={200}>
            <p className="text-lg text-gray-600 leading-relaxed">
              Every day that your critical infrastructure sits idle or under-staffed drains capital.
              Vectr cuts traditional workforce mobilization timelines by 70%, deploying certified,
              specialized technical crews to Nuclear, Gas, and Data Center projects before the delay
              can hit your bottom line.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section id="mission-content" className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal direction="up">
            <h2 className="text-3xl font-bold mb-4">The Real Cost of an Empty Job Site</h2>
            <p className="text-gray-600 leading-relaxed max-w-3xl mb-16">
              When a specialized project stalls, it&apos;s not just an open headcount — it&apos;s a
              compounding financial leak. Every hour spent waiting on specialized talent burns budget,
              pushes your commercial operation date, and threatens your ROI.
            </p>
          </ScrollReveal>

          {missionSections.map((section, si) => (
            <ScrollReveal key={section.id} delay={si * 80} direction="up">
              <div className="mb-20">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-sm font-mono text-gray-400">{section.id}</span>
                  <span className="text-xs font-bold tracking-widest uppercase text-vectr-accent">
                    {section.label}
                  </span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4">{section.title}</h3>
                <p className="text-gray-600 mb-8 max-w-2xl">{section.description}</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {section.points.map((point, pi) => (
                    <div
                      key={point.title}
                      className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                      style={{ transitionDelay: `${pi * 50}ms` }}
                    >
                      <h4 className="font-bold mb-3">{point.title}</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">{point.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}

          <ScrollReveal direction="scale">
            <div className="text-center py-16 border-t border-gray-300">
              <p className="text-2xl md:text-3xl font-bold max-w-2xl mx-auto leading-tight">
                We are the bridge between digital intelligence and real world infrastructure.
              </p>
              <p className="text-gray-600 mt-4 max-w-xl mx-auto">
                Bureaucracy doesn&apos;t get to slow down the industries that power the world. This
                isn&apos;t resource supply. It&apos;s engineered speed.
              </p>
              <Link to="/request-crew" className="btn-dark inline-block mt-8">
                Request Crews
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
