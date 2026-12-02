import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { validateNewsletterEmail } from '../utils/storeLogic';

interface FooterSectionProps {
  onSelectCategory: (category: string) => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ onSelectCategory }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [message, setMessage] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateNewsletterEmail(email);
    if (!res.valid) {
      setStatus('error');
      setMessage(res.error || 'Please enter a valid email address.');
      return;
    }
    setStatus('success');
    setMessage('Welcome to PA’LA PACA! Check your inbox for 10% off.');
    setEmail('');
  };

  const handleLinkClick = (category: string) => {
    onSelectCategory(category);
    const el = document.getElementById('bestsellers-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      aria-label="Site Footer"
      className="bg-[#0B0B0B] text-white pt-14 pb-12 px-4 sm:px-8 border-t border-white/10"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1220px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start"
      >
        {/* Column 1: White Logo + Tagline + Social Icons */}
        <div className="lg:col-span-3 flex flex-col items-start sm:items-center lg:items-start">
          <div className="flex flex-col items-center">
            <BrandLogo theme="light" size="lg" showTagline />
            <div className="mt-5 flex items-center gap-5 text-white/85">
              {/* Instagram */}
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="Follow PA'LA PACA on Instagram"
                className="p-1.5 rounded-full hover:text-white hover:-translate-y-0.5 hover:bg-white/10 transition-all duration-200"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              {/* YouTube */}
              <a
                href="#youtube"
                onClick={(e) => e.preventDefault()}
                aria-label="Watch PA'LA PACA on YouTube"
                className="p-1.5 rounded-full hover:text-white hover:-translate-y-0.5 hover:bg-white/10 transition-all duration-200"
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6Z" fill="currentColor" />
                </svg>
              </a>
              {/* TikTok */}
              <a
                href="#tiktok"
                onClick={(e) => e.preventDefault()}
                aria-label="Follow PA'LA PACA on TikTok"
                className="p-1.5 rounded-full hover:text-white hover:-translate-y-0.5 hover:bg-white/10 transition-all duration-200"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.34 0 .66.06.96.16V9.01a6.33 6.33 0 0 0-.96-.08A6.34 6.34 0 0 0 3 15.27 6.34 6.34 0 0 0 9.34 21.6a6.34 6.34 0 0 0 6.34-6.33V8.73a8.2 8.2 0 0 0 4.78 1.52V6.79a4.85 4.85 0 0 1-.87-.1Z" />
                </svg>
              </a>
              {/* X / Twitter */}
              <a
                href="#x"
                onClick={(e) => e.preventDefault()}
                aria-label="Follow PA'LA PACA on X"
                className="p-1.5 rounded-full hover:text-white hover:-translate-y-0.5 hover:bg-white/10 transition-all duration-200"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Column 2: SHOP */}
        <div className="lg:col-span-2">
          <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-white mb-4">
            SHOP
          </h3>
          <ul className="space-y-2.5 text-[13px] text-neutral-300">
            {[
              { label: 'All Products', cat: 'All' },
              { label: 'New Arrivals', cat: 'New Arrivals' },
              { label: 'Women', cat: 'Gen Z Style' },
              { label: 'Men', cat: "Men's Collection" },
              { label: 'Sale', cat: 'Sale' },
            ].map((link) => (
              <li key={link.label}>
                <button
                  type="button"
                  onClick={() => handleLinkClick(link.cat)}
                  className="hover:text-white hover:translate-x-0.5 transition-all duration-150 cursor-pointer"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: CUSTOMER CARE */}
        <div className="lg:col-span-2">
          <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-white mb-4">
            CUSTOMER CARE
          </h3>
          <ul className="space-y-2.5 text-[13px] text-neutral-300">
            {[
              'Contact Us',
              'Shipping & Delivery',
              'Returns & Exchanges',
              'Size Guide',
              'FAQs',
            ].map((label) => (
              <li key={label}>
                <a
                  href={`#${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white hover:translate-x-0.5 inline-block transition-all duration-150"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: ABOUT US */}
        <div className="lg:col-span-2">
          <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-white mb-4">
            ABOUT US
          </h3>
          <ul className="space-y-2.5 text-[13px] text-neutral-300">
            {[
              'Our Story',
              'Sustainability',
              'Careers',
              'Press',
              'Store Locator',
            ].map((label) => (
              <li key={label}>
                <a
                  href={`#${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white hover:translate-x-0.5 inline-block transition-all duration-150"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 5: STAY CONNECTED Newsletter */}
        <div className="lg:col-span-3">
          <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-white mb-3">
            STAY CONNECTED
          </h3>
          <p className="text-[13px] leading-relaxed text-neutral-300 mb-4">
            Sign up for updates and get 10% off your first order.
          </p>

          <form onSubmit={handleSubscribe} noValidate className="relative">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <div className="flex items-center bg-white rounded-lg p-1 shadow-sm ring-2 ring-transparent focus-within:ring-white/40 transition-all duration-200">
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="Enter your email"
                className="flex-1 min-w-0 bg-transparent px-3 py-2 text-[13px] text-[#111111] placeholder:text-neutral-500 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="w-9 h-9 rounded-md bg-[#111111] text-white flex items-center justify-center shrink-0 hover:bg-neutral-800 active:scale-95 transition-all duration-150 cursor-pointer"
              >
                {status === 'success' ? (
                  <Check className="w-4 h-4 text-[#84CC16]" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </button>
            </div>

            {status !== 'idle' && (
              <motion.p
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                className={`mt-2 text-xs font-medium ${
                  status === 'error' ? 'text-red-400' : 'text-[#84CC16]'
                }`}
              >
                {message}
              </motion.p>
            )}
          </form>
        </div>
      </motion.div>
    </footer>
  );
};
