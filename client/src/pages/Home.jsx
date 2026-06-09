import { useState } from 'react';
import { Link } from 'react-router-dom';
import ScrollIndicator from '../components/ScrollIndicator';
import ScrollReveal from '../components/ScrollReveal';
import FAQ from '../components/FAQ';
import { processSteps, features, faqs } from '../data/content';

export default function Home() {
  const [activeStep, setActiveStep] = useState(1);
  const step = processSteps[activeStep];

  return (
    <div>
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-24 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gray-300 rounded-lg rotate-12 animate-float" />
          <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-gray-200 rounded-lg -rotate-6 animate-float-delayed" />
          <div className="absolute bottom-1/4 left-1/3 w-32 h-32 bg-gray-300 rounded-lg rotate-45 animate-float" />
        </div>

        <ScrollReveal className="relative z-10 max-w-4xl" direction="up">
          <h1 className="section-heading mb-6">The New Standard in Staffing</h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            AI driven speed. Expert curation. We mobilize verified crews to protect your schedule
            and your bottom line in high-consequence environments.
          </p>
        </ScrollReveal>

        <ScrollReveal className="mt-16 relative z-10" delay={200} direction="up">
          <ScrollIndicator targetId="process" />
        </ScrollReveal>
      </section>

      <section id="process" className="min-h-screen px-6 py-24 bg-white/50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal direction="left">
            <div className="space-y-4">
              {processSteps.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setActiveStep(i)}
                  className={`w-full text-left p-4 rounded-lg transition-all duration-300 ${
                    activeStep === i
                      ? 'bg-white shadow-md scale-[1.02]'
                      : 'hover:bg-white/60 hover:translate-x-1'
                  }`}
                >
                  <span className="text-sm text-gray-400 font-mono">{s.id}</span>
                  <h3
                    className={`text-xl font-bold mt-1 transition-colors duration-300 ${
                      activeStep === i ? 'text-gray-900' : 'text-gray-500'
                    }`}
                  >
                    {s.title}
                  </h3>
                </button>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={150}>
            <div className="relative min-h-[300px]">
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="grid grid-cols-6 gap-2 rotate-12">
                  {Array.from({ length: 24 }).map((_, i) => (
                    <div key={i} className="w-8 h-8 bg-gray-400 rotate-45" />
                  ))}
                </div>
              </div>
              <div key={step.id} className="relative z-10 step-content-enter">
                <span className="text-sm text-gray-400 font-mono">{step.id}</span>
                <h2 className="text-3xl font-bold mt-2 mb-6">{step.title}</h2>
                <p className="text-gray-600 leading-relaxed text-lg">{step.description}</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal direction="up">
            <h2 className="section-heading mb-16 max-w-3xl">
              Designed for today&apos;s operations, beyond legacy staffing workflows.
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 100} direction="up">
                <div className="space-y-4 group">
                  <div className="w-12 h-12 flex items-center justify-center text-2xl border border-gray-300 rounded transition-transform duration-300 group-hover:scale-110 group-hover:border-gray-900">
                    {f.icon}
                  </div>
                  <h3 className="text-lg font-bold">{f.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{f.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 bg-vectr-card/50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal direction="left">
            <div className="aspect-[4/3] bg-gradient-to-br from-gray-300 to-gray-400 rounded-2xl overflow-hidden relative transition-transform duration-500 hover:scale-[1.02]">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white/80">
                  <div className="text-6xl mb-4">⚙</div>
                  <p className="text-sm font-medium">Industrial Operations</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={150}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Nuclear-grade standards across every site.
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              Modeled on nuclear-grade environments, our process enforces badge compliance,
              protected timelines and zero-error tolerance.
            </p>
            <Link to="/industries" className="btn-dark inline-block">
              Explore Our Industries
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <ScrollReveal direction="left">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              How we work and how we deliver industrial-grade staffing.
            </h2>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={150}>
            <FAQ items={faqs} />
          </ScrollReveal>
        </div>
      </section>

      <section className="px-6 py-24 text-center">
        <ScrollReveal direction="scale">
          <p className="text-2xl md:text-3xl font-semibold text-gray-700 max-w-3xl mx-auto mb-8">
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
