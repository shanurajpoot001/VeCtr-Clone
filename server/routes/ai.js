import { Router } from 'express';

const router = Router();

const KNOWLEDGE = `
You are Vectr AI Assistant — a helpful staffing expert for Vectr, an industrial staffing company.
Vectr specializes in high-stakes environments: Nuclear Power, Gas Turbines, Data Centers, and Semiconductors.
Key facts:
- AI-driven speed with expert curation for verified crews
- Mobilization in hours, not days
- Zero-fail compliance: background checks, drug testing, certifications before dispatch
- Industries: Nuclear, Gas, Data Centers, Semiconductors
- Services: schedulers, welders, electricians, boilermakers, and more
- Request crews at /request-crew or Apply at /apply
- Cuts traditional mobilization timelines by 70%
Keep answers concise, professional, and helpful. If asked about pricing, say to contact via Request Crews form.
`;

const fallbackReply = (message) => {
  const lower = message.toLowerCase();

  if (lower.includes('nuclear') || lower.includes('industr')) {
    return 'Vectr staffs Nuclear, Gas, Data Centers, and Semiconductors with verified industrial craft — welders, electricians, schedulers, and more. Visit Request Crews to mobilize a team.';
  }
  if (lower.includes('fast') || lower.includes('mobiliz') || lower.includes('speed')) {
    return 'Vectr mobilizes precision-matched crews in hours, not days. One request activates our mobilization engine with AI-driven talent matching.';
  }
  if (lower.includes('compliance') || lower.includes('background') || lower.includes('check')) {
    return 'We use a Zero-Fail Compliance model — automated background checks, drug testing (FFD), and site-specific certifications before anyone is cleared for dispatch.';
  }
  if (lower.includes('apply') || lower.includes('job') || lower.includes('work')) {
    return 'Skilled tradespeople can join the Vectr Network via our Apply page. We continuously scout top-tier talent for high-stakes environments.';
  }
  if (lower.includes('request') || lower.includes('crew')) {
    return 'To request crews, fill out the Request Crews form with your company details and industry. Our team responds 24/7 for critical outages.';
  }

  return 'Vectr is the new standard in industrial staffing — AI-driven speed, expert curation, and verified crews for Nuclear, Gas, Data Centers, and Semiconductors. How can I help you today?';
};

router.post('/chat', async (req, res) => {
  try {
    const { message } = req.body;
    if (!message?.trim()) {
      return res.status(400).json({ error: 'Message is required.' });
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (apiKey) {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: KNOWLEDGE },
            { role: 'user', content: message },
          ],
          max_tokens: 300,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const reply = data.choices?.[0]?.message?.content || fallbackReply(message);
        return res.json({ reply, source: 'openai' });
      }
    }

    res.json({ reply: fallbackReply(message), source: 'local' });
  } catch {
    res.json({ reply: fallbackReply(req.body?.message || ''), source: 'local' });
  }
});

export default router;
