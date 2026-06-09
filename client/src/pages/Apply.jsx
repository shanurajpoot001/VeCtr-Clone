import { useState } from 'react';
import ScrollReveal from '../components/ScrollReveal';

const availabilityOptions = ['Immediately', 'Within 30 days', 'Within 3 months', 'Future'];

export default function Apply() {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    trade: '',
    experience: '',
    certifications: '',
    availability: 'Immediately',
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus({ type: 'error', message: data.error || 'Submission failed.' });
        return;
      }

      setStatus({
        type: 'success',
        message: 'Application submitted! Welcome to the Vectr Network.',
      });
      setForm({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        trade: '',
        experience: '',
        certifications: '',
        availability: 'Immediately',
      });
    } catch {
      setStatus({ type: 'error', message: 'Network error. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  const sections = [
    {
      title: 'The search never stops',
      text: "We don't wait for an outage to start looking for a crew. We are constantly scouting for top-tier tradespeople. Whether you are available right now or locked in on another job for six months, we want to know who you are.",
    },
    {
      title: 'Skill is our currency',
      text: 'We specialize in high-stakes environments. Nuclear, gas, data infrastructure. In these industries, precision isn\'t optional. We prioritize talent, experience, and certification above all else.',
    },
    {
      title: 'An open door for professionals',
      text: "This isn't just an application for a single job; it's an entry into a premier talent pool. By joining the Vectr Network, you ensure that when high-value contracts open up, your name is at the top of the list.",
    },
  ];

  return (
    <div className="pt-24">
      <section className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal direction="up">
          <h1 className="section-heading mb-6">
            Great projects rely
            <br />
            on great people.
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl leading-relaxed mb-8">
            We continuously source top industry talent, from engineers to precision millwrights. So
            when work begins, the right team is already in place.
          </p>
          <button onClick={() => setShowForm(true)} className="btn-accent">
            Apply Now to Vectr
          </button>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-6 py-16 bg-white/50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {sections.map((s, i) => (
            <ScrollReveal key={s.title} delay={i * 100} direction="up">
            <div>
              <h2 className="text-xl font-bold mb-4">{s.title}</h2>
              <p className="text-gray-600 text-sm leading-relaxed">{s.text}</p>
            </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {showForm && (
        <section className="px-6 py-16">
          <ScrollReveal direction="up">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-2">Get on our Radar</h2>
            <p className="text-gray-600 mb-8 text-sm">
              Introduce yourself to the network. We review every profile to match skills with
              upcoming demands.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5 bg-white rounded-2xl p-8 border border-gray-200">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-vectr-accent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">
                    Last Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-vectr-accent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-vectr-accent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5">Phone</label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-vectr-accent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5">
                  Trade / Role <span className="text-red-500">*</span>
                </label>
                <input
                  name="trade"
                  value={form.trade}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Welder, Electrician, Scheduler"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-vectr-accent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5">
                  Years of Experience <span className="text-red-500">*</span>
                </label>
                <input
                  name="experience"
                  value={form.experience}
                  onChange={handleChange}
                  required
                  placeholder="e.g. 10 years"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-vectr-accent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5">Certifications</label>
                <input
                  name="certifications"
                  value={form.certifications}
                  onChange={handleChange}
                  placeholder="e.g. Nuclear Q, AWS D1.1"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-vectr-accent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-3">
                  Availability <span className="text-red-500">*</span>
                </label>
                <div className="flex flex-wrap gap-4">
                  {availabilityOptions.map((opt) => (
                    <label key={opt} className="flex items-center gap-2 cursor-pointer text-sm">
                      <input
                        type="radio"
                        name="availability"
                        value={opt}
                        checked={form.availability === opt}
                        onChange={handleChange}
                        className="accent-vectr-accent"
                      />
                      {opt}
                    </label>
                  ))}
                </div>
              </div>

              {status.message && (
                <div
                  className={`text-sm p-3 rounded-lg ${
                    status.type === 'success'
                      ? 'bg-green-50 text-green-700 border border-green-200'
                      : 'bg-red-50 text-red-700 border border-red-200'
                  }`}
                >
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-accent w-full py-3.5 disabled:opacity-50"
              >
                {submitting ? 'Submitting...' : 'Submit Application'}
              </button>
            </form>
          </div>
          </ScrollReveal>
        </section>
      )}
    </div>
  );
}
