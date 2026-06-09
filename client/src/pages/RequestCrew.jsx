import { useState } from 'react';
import ScrollReveal from '../components/ScrollReveal';

const industries = ['Nuclear', 'Gas', 'Data Centers', 'Semiconductors', 'Other'];

export default function RequestCrew() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    companyName: '',
    workEmail: '',
    contactNumber: '',
    industry: 'Nuclear',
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
      const res = await fetch('/api/crew-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus({ type: 'error', message: data.error || 'Submission failed.' });
        return;
      }

      setStatus({ type: 'success', message: 'Request submitted! Our team will contact you shortly.' });
      setForm({
        firstName: '',
        lastName: '',
        companyName: '',
        workEmail: '',
        contactNumber: '',
        industry: 'Nuclear',
      });
    } catch {
      setStatus({ type: 'error', message: 'Network error. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <ScrollReveal direction="left">
        <div>
          <h1 className="section-heading mb-6">Request Crews</h1>
          <p className="text-gray-600 leading-relaxed mb-2">Critical outages don&apos;t wait.</p>
          <p className="text-gray-600 leading-relaxed mb-2">
            Contact Vectr 24/7 to mobilize a specialized team to your site immediately.
          </p>
          <p className="text-gray-500 text-sm">Tell us your scope; we&apos;ll handle the scale.</p>
        </div>
        </ScrollReveal>

        <ScrollReveal direction="right" delay={150}>
        <form onSubmit={handleSubmit} className="space-y-5">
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
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-vectr-accent bg-white"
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
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-vectr-accent bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">
              Company Name <span className="text-red-500">*</span>
            </label>
            <input
              name="companyName"
              value={form.companyName}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-vectr-accent bg-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">
              Work email <span className="text-red-500">*</span>
            </label>
            <input
              name="workEmail"
              type="email"
              value={form.workEmail}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-vectr-accent bg-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Contact Number</label>
            <input
              name="contactNumber"
              value={form.contactNumber}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-vectr-accent bg-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-3">
              Industry <span className="text-red-500">*</span>
            </label>
            <div className="flex flex-wrap gap-4">
              {industries.map((ind) => (
                <label key={ind} className="flex items-center gap-2 cursor-pointer text-sm">
                  <input
                    type="radio"
                    name="industry"
                    value={ind}
                    checked={form.industry === ind}
                    onChange={handleChange}
                    className="accent-vectr-accent"
                  />
                  {ind}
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

          <p className="text-xs text-gray-500">
            By submitting, you agree that Vectr collects the information in this form to respond to
            your staffing inquiry.
          </p>

          <button
            type="submit"
            disabled={submitting}
            className="btn-accent w-full py-3.5 disabled:opacity-50"
          >
            {submitting ? 'Submitting...' : 'Submit'}
          </button>
        </form>
        </ScrollReveal>
      </div>
    </div>
  );
}
