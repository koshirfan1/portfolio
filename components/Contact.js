'use client';
import { useState } from 'react';

// Web3Forms (muft) ki access key yahan paste karein. Khali ho to visitor ka email app khulta hai.
const ACCESS_KEY = '';
const EMAIL = 'khandev1211@gmail.com';

export default function Contact() {
  const [status, setStatus] = useState('');
  async function send(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (!ACCESS_KEY) {
      const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join('\n');
      window.location.href = `mailto:${EMAIL}?subject=New project&body=${encodeURIComponent(body)}`;
      return setStatus(`Your email app should open. If it doesn’t, write to ${EMAIL}.`);
    }
    setStatus('Sending your message');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ access_key: ACCESS_KEY, ...data }),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus('Message sent.');
    } catch {
      setStatus(`Message not sent. Please email ${EMAIL}.`);
    }
  }
  const input = (name, type = 'text', required = true) => (
    <label className="block text-sm text-neutral-400">{name}
      <input name={name} type={type} required={required} className="field text-base text-white" />
    </label>
  );
  const select = (name, options) => (
    <label className="block text-sm text-neutral-400">{name}
      <select name={name} className="field text-base text-white">{options.map((o) => <option key={o}>{o}</option>)}</select>
    </label>
  );
  return (
    <form onSubmit={send} className="glass grid gap-6 rounded-3xl p-8 md:grid-cols-2 md:p-12">
      {input('Name')}{input('Company', 'text', false)}{input('Email', 'email')}
      {select('Project Type', ['3D Product Animation', 'CGI Commercial', 'AI Video', 'Architectural Visualization', 'Motion Graphics'])}
      {select('Budget', ['$100 – $500', '$500 – $1,000', '$1,000 – $5,000', '$5,000+'])}
      <label className="block text-sm text-neutral-400 md:col-span-2">Message
        <textarea name="Message" rows="4" required className="field text-base text-white" />
      </label>
      <div className="md:col-span-2">
        <button className="btn-solid">Send Message</button>
        <p role="status" className="mt-3 text-sm text-neutral-300">{status}</p>
      </div>
    </form>
  );
}
