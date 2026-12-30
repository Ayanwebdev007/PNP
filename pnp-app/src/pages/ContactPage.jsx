import React, { useState } from 'react';
import { ArrowRight, Mail, MapPin, Navigation, Phone, Send } from 'lucide-react';
import { offices } from '../data/officesData';

const EMAIL = 'sales@pnpind.com';
const HEAD_OFFICE = offices.find((o) => o.type === 'hq');
const HEAD_OFFICE_PLACE = encodeURIComponent('PNP Polytex, Mangal Aarambh, Kora Kendra, Borivali West, Mumbai 400092');

const interests = ['NYTEX Nylon Yarn', 'Coated Fabric', 'Webbings', 'Label Tapes', 'Warehouse Racking', 'Office Furniture', 'Synwood', 'Haowood', 'HAO Ventilators', 'TIE Roofing Screws', 'Jaquar Lighting', 'Dealer / Distributor Enquiry', 'Other'];

const directions = (o) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(o.address)}`;

// "9223391019" reads better as "92233 91019".
const pretty = (n) => n.replace(/^(\d{5})(\d{5})/, '$1 $2');

// The office list writes several numbers in one string ("0261 236 5271, 230 2014, M: 92769 09040", "080 2211 2449/51/60").
// Split it and link each complete number; short endings and local numbers stay as text.
function PhoneList({ phone }) {
  return phone.split(/,\s*|\s+\/\s+/).map((raw) => {
    const text = pretty(raw.replace(/^M:\s*/, ''));
    const main = text.split('/')[0].replace(/-(\d{2})$/, '').replace(/[^\d+]/g, '');
    if (main.length < 10) return <span key={raw} className="block">{text}</span>;
    const tel = main.startsWith('+') ? main : `+91${main.replace(/^0/, '')}`;
    return <a key={raw} href={`tel:${tel}`} className="block hover:text-[#ed1c23] transition-colors">{text}</a>;
  });
}

const fieldClass = 'mt-1.5 w-full h-12 px-4 bg-white border border-neutral-300 rounded-xl text-base text-neutral-900 focus:outline-none focus:border-[#ed1c23] focus:ring-1 focus:ring-[#ed1c23] transition-colors';

const Field = ({ label, required, className = '', children }) => (
  <label className={`block text-sm font-medium ${className}`}>
    {label}{required && <span className="text-[#ed1c23]"> *</span>}
    {children}
  </label>
);

// There is no form backend yet, so the enquiry opens in the visitor's own email app, addressed to PNP.
function EnquiryForm() {
  const [opened, setOpened] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const body = [`Name: ${f.name}`, f.company && `Company: ${f.company}`, `Phone: ${f.phone}`, `Email: ${f.email}`, `Interested in: ${f.interest}`, '', f.message].filter((l) => l !== '' || f.message).filter((l) => l !== undefined && l !== null).join('\r\n');
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Enquiry: ${f.interest}`)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-x-4 gap-y-5">
      <Field label="Name" required><input name="name" required autoComplete="name" className={fieldClass} /></Field>
      <Field label="Company"><input name="company" autoComplete="organization" className={fieldClass} /></Field>
      <Field label="Phone" required><input name="phone" type="tel" required autoComplete="tel" className={fieldClass} /></Field>
      <Field label="Email" required><input name="email" type="email" required autoComplete="email" className={fieldClass} /></Field>
      <Field label="I'm interested in" required className="sm:col-span-2">
        <select name="interest" required defaultValue="" className={fieldClass}>
          <option value="" disabled>Choose a product</option>
          {interests.map((i) => <option key={i}>{i}</option>)}
        </select>
      </Field>
      <Field label="Message" className="sm:col-span-2"><textarea name="message" rows={4} className={`${fieldClass} h-auto py-3 resize-y`} /></Field>
      <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center gap-4">
        <button type="submit" className="shrink-0 px-7 py-3.5 bg-[#ed1c23] hover:bg-[#c9141a] text-white text-sm font-bold rounded-full flex items-center justify-center gap-2 transition-colors">
          <Send className="w-4 h-4" /> Send Enquiry
        </button>
        <p role="status" className="text-sm text-neutral-600">
          {opened
            ? <>Your email app should now be open with the enquiry. Press send there. If it didn’t open, write to <a href={`mailto:${EMAIL}`} className="font-medium text-[#ed1c23] underline">{EMAIL}</a>.</>
            : 'Opens in your email app, ready to send.'}
        </p>
      </div>
    </form>
  );
}

export default function ContactPage() {
  return (
    <div className="bg-white text-neutral-900">

      {/* Hero */}
      <section className="relative flex flex-col justify-end min-h-[62svh] overflow-hidden text-white">
        <img src="/assets/manufacturing/plant-panorama.webp" alt="NYTEX factory at Bhilad" className="absolute inset-0 w-full h-full object-cover object-[55%_60%]" />
        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black via-black/65 to-transparent" />
        <div className="relative w-full flex flex-col lg:flex-row items-center justify-center gap-5 lg:gap-8 text-center px-4 md:px-8 pb-10 lg:pb-12">
          <h1 className="text-3xl xl:text-5xl font-medium tracking-tight max-lg:text-balance">10 Offices in India, <span className="text-[#fff100]">1 in Taipei</span></h1>
          <a href="#offices" className="px-7 py-3.5 bg-[#ed1c23] hover:bg-[#c9141a] text-white text-sm font-bold rounded-full flex items-center justify-center gap-2 whitespace-nowrap transition-colors">
            Find Your Nearest <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Head office + enquiry form */}
      <section id="enquiry" className="scroll-mt-20 py-12 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16">
          <address className="lg:col-span-5 not-italic rounded-2xl overflow-hidden bg-[#ed1c23] text-white flex flex-col">
            <div className="p-6 lg:p-8">
              <h2 className="text-3xl lg:text-4xl font-medium tracking-tight">Head Office, <span className="text-[#fff100]">Mumbai</span></h2>
              <ul className="mt-6 space-y-4 lg:text-lg">
                <li className="flex gap-3"><MapPin className="w-5 h-5 shrink-0 mt-1 text-[#fff100]" /> {HEAD_OFFICE.address}</li>
                <li><a href="tel:+912240140181" className="flex gap-3 hover:underline"><Phone className="w-5 h-5 shrink-0 mt-1 text-[#fff100]" /> 022 4014 0181 - 88</a></li>
                <li><a href={`mailto:${EMAIL}`} className="flex gap-3 hover:underline"><Mail className="w-5 h-5 shrink-0 mt-1 text-[#fff100]" /> {EMAIL}</a></li>
              </ul>
              <a href={directions(HEAD_OFFICE)} target="_blank" rel="noopener noreferrer" className="mt-7 px-7 py-3.5 bg-white hover:bg-[#fff100] text-[#ed1c23] text-sm font-bold rounded-full inline-flex items-center gap-2 transition-colors">
                <Navigation className="w-4 h-4" /> Get Directions
              </a>
            </div>
            <iframe
              title="PNP head office on Google Maps"
              src={`https://maps.google.com/maps?q=${HEAD_OFFICE_PLACE}&z=15&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full flex-1 min-h-60 border-0 bg-neutral-100"
            />
          </address>

          <div className="lg:col-span-7">
            <h2 className="text-3xl lg:text-5xl font-medium tracking-tight">Send an <span className="text-[#ed1c23]">Enquiry</span></h2>
            <div className="mt-6 lg:mt-8"><EnquiryForm /></div>
          </div>
        </div>
      </section>

      {/* Office directory: every address in one place, no clicking through */}
      <section id="offices" className="scroll-mt-20 pb-12 lg:pb-20">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          <h2 className="text-3xl lg:text-5xl font-medium tracking-tight">Our <span className="text-[#ed1c23]">Offices</span></h2>
          <ul className="mt-6 lg:mt-8 border-t border-neutral-300">
            {offices.map((o) => {
              const [, city, tag] = o.name.match(/^(.*?)(?:\s*\((.*)\))?$/);
              return (
                <li key={o.name} className="border-b border-neutral-200 py-5 lg:py-6 grid lg:grid-cols-[220px_1fr_190px_230px_auto] gap-x-8 gap-y-2.5 lg:items-start">
                  <h3 className="text-xl font-medium tracking-tight flex items-baseline gap-2.5 lg:block">
                    {city}
                    {tag && <span className="lg:block lg:mt-1 text-xs font-bold uppercase tracking-widest text-[#ed1c23]">{tag}</span>}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">{o.address}</p>
                  <div className="font-medium leading-relaxed flex flex-wrap gap-x-5 lg:block"><PhoneList phone={o.phone} /></div>
                  <a href={`mailto:${o.email}`} className="font-medium leading-relaxed hover:text-[#ed1c23] transition-colors">{o.email}</a>
                  <a href={directions(o)} target="_blank" rel="noopener noreferrer" aria-label={`Directions to ${o.name}`} className="justify-self-start text-sm font-bold text-[#ed1c23] hover:underline inline-flex items-center gap-1.5 lg:leading-[1.625rem]">
                    <Navigation className="w-4 h-4" /> Directions
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
