/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, ChevronRight, Star, Cake, Utensils, 
  Truck, Award, Users, Instagram, Facebook, 
  MapPin, Phone, Mail, Clock, Send, MessageCircle
} from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Our Cakes', href: '#cakes' },
  { name: 'Custom Orders', href: '#custom-orders' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' }
];

const stats = [
  { id: 'stat1', icon: <Cake className="w-6 h-6" />, value: '2,400+', label: 'Happy Customers' },
  { id: 'stat2', icon: <Star className="w-6 h-6" />, value: '4.9/5', label: 'Average Rating' },
  { id: 'stat3', icon: <Award className="w-6 h-6" />, value: '8 Years', label: 'Baking Excellence' },
  { id: 'stat4', icon: <Truck className="w-6 h-6" />, value: 'Same-Week', label: 'Delivery Available' }
];

const cakes = [
  { id: 1, emoji: '🎂', name: 'Classic Celebration', desc: 'Vanilla sponge with buttercream & fresh flowers.', price: '£45', gradient: 'from-cream to-blush' },
  { id: 2, emoji: '🍫', name: 'Chocolate Indulgence', desc: 'Triple-layer dark chocolate ganache.', price: '£55', gradient: 'from-mocha-light to-mocha' },
  { id: 3, emoji: '🌸', name: 'Floral Dream', desc: 'Lemon & elderflower with hand-piped roses.', price: '£65', gradient: 'from-blush to-gold-light' },
  { id: 4, emoji: '💍', name: 'Wedding Tiers', desc: 'Elegant multi-tier cakes for your special day.', price: '£180', gradient: 'from-ivory to-cream' },
  { id: 5, emoji: '🎉', name: 'Kids\' Party Fun', desc: 'Colourful, character-themed custom designs.', price: '£50', gradient: 'from-gold-light to-blush' },
  { id: 6, emoji: '🏢', name: 'Corporate & Events', desc: 'Branded or themed cakes for any event.', price: '£75', gradient: 'from-mocha to-text-dark' }
];

const steps = [
  { id: 1, icon: '📋', title: 'Choose Your Cake', desc: 'Browse our flavours, sizes, and styles — or describe your dream cake.' },
  { id: 2, icon: '💬', title: 'Tell Us Your Vision', desc: 'Share your date, occasion, dietary needs, and design ideas via our order form.' },
  { id: 3, icon: '🎂', title: 'We Bake & Deliver', desc: 'We handcraft your cake and deliver it fresh — right on time for your celebration.' }
];

const testimonials = [
  { id: 1, rating: 5, text: '"The cake was absolutely stunning — it looked like something from a magazine. Our guests couldn\'t stop talking about it!"', author: 'Sarah M.', context: 'Birthday Order' },
  { id: 2, rating: 5, text: '"BakeCake made our wedding cake dreams come true. It tasted as beautiful as it looked. Cannot recommend enough."', author: 'James & Priya', context: 'Wedding Cake' },
  { id: 3, rating: 5, text: '"Ordered a custom cake for my son\'s birthday — the team was so helpful with the design and it arrived perfectly on time."', author: 'Aisha R.', context: 'Custom Order' }
];

const CountUp = ({ value, label }: { value: string, label: string }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const numericValue = parseInt(value.replace(/[^0-9]/g, ''));
  const suffix = value.replace(/[0-9]/g, '');

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      onViewportEnter={() => {
        let start = 0;
        const duration = 2000;
        const end = numericValue;
        const startTime = Date.now();
        
        const update = () => {
          const now = Date.now();
          const progress = Math.min((now - startTime) / duration, 1);
          const current = Math.floor(progress * end);
          setDisplayValue(current);
          if (progress < 1) requestAnimationFrame(update);
        };
        requestAnimationFrame(update);
      }}
      viewport={{ once: true }}
      className="text-center"
    >
      <div className="text-3xl md:text-4xl font-serif font-bold text-gold mb-1">
        {displayValue.toLocaleString()}{suffix}
      </div>
      <div className="text-cream/80 text-sm md:text-base uppercase tracking-wider">{label}</div>
    </motion.div>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [showMobileCTA, setShowMobileCTA] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowToast(true);
    setTimeout(() => setShowToast(false), 5000);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div id="home" className="min-h-screen selection:bg-gold selection:text-white">
      {/* Navigation */}
      <nav 
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-ivory/95 backdrop-blur-sm shadow-warm py-3' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          <a href="#home" id="logo" className="text-2xl font-serif font-bold text-mocha flex items-center gap-2">
            🎂 <span className="hidden sm:inline">BakeCake</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-text-mid hover:text-gold transition-colors font-medium"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              className="bg-gold hover:bg-gold-light text-text-dark px-6 py-2.5 rounded-pill font-bold transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              Order Now
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            id="mobile-menu-btn"
            className="md:hidden p-2 text-mocha"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-ivory border-t border-cream overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-4">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg text-text-mid font-medium py-2"
                  >
                    {link.name}
                  </a>
                ))}
                <a 
                  href="#contact" 
                  onClick={() => setIsMenuOpen(false)}
                  className="bg-gold text-text-dark text-center py-4 rounded-xl font-bold shadow-md"
                >
                  Order Now
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section 
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-cream via-ivory to-blush/30"
      >
        {/* Background blobs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blush/10 rounded-full blur-3xl -z-10" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl -z-10" />

        <div className="max-w-5xl mx-auto px-4 pt-20 text-center flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            id="hero-title"
            className="text-5xl md:text-8xl font-serif font-bold text-mocha mb-6 leading-tight"
          >
            Every Celebration Deserves a Perfect Cake
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            id="hero-subtitle"
            className="text-lg md:text-xl text-text-mid max-w-2xl mb-12 leading-relaxed"
          >
            Handcrafted, custom-designed cakes for birthdays, weddings, and every sweet moment in between.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-16"
          >
            <a 
              href="#contact" 
              className="bg-gold hover:bg-gold-light text-text-dark px-10 py-4 rounded-pill font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              Order Your Cake
            </a>
            <a 
              href="#cakes" 
              className="border-2 border-mocha text-mocha hover:bg-mocha hover:text-cream px-10 py-4 rounded-pill font-bold text-lg transition-all"
            >
              View Our Menu
            </a>
          </motion.div>

          <motion.div 
            id="floating-cake"
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="text-8xl select-none"
          >
            🎂
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 text-mocha opacity-50"
          >
            <ChevronRight className="rotate-90 w-8 h-8" />
          </motion.div>
        </div>
      </section>

      {/* Trust Bar */}
      <section id="trust-bar" className="bg-mocha py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.id}>
                <div className="text-gold flex justify-center mb-2">{stat.icon}</div>
                <CountUp value={stat.value} label={stat.label} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cakes */}
      <section id="cakes" className="py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-mocha mb-4">Our Signature Creations</h2>
            <p className="text-text-mid text-lg">Every cake is made to order, using only the finest ingredients.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {cakes.map((cake, index) => (
              <motion.div
                key={cake.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white rounded-card overflow-hidden shadow-warm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-cream/50"
              >
                <div className={`h-64 bg-gradient-to-br ${cake.gradient} flex items-center justify-center relative overflow-hidden`}>
                  <span className="text-7xl group-hover:scale-125 transition-transform duration-500 z-10">{cake.emoji}</span>
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-serif font-bold text-mocha mb-2">{cake.name}</h3>
                  <p className="text-text-mid mb-4 line-clamp-2">{cake.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-gold font-bold text-lg">Starting from {cake.price}</span>
                    <a 
                      href="#contact" 
                      className="text-mocha font-bold border-b-2 border-transparent hover:border-gold hover:text-gold transition-all"
                    >
                      Order This Cake
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-cream/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-mocha mb-4">Ordering is as Easy as 1-2-3</h2>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Desktop connecting line */}
            <div className="hidden md:block absolute top-[15%] left-[20%] right-[20%] h-px border-t-2 border-dashed border-gold/30 -z-10" />

            {steps.map((step, index) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative text-center p-8 bg-white/50 backdrop-blur-sm rounded-3xl"
              >
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-8xl text-gold/10 font-serif font-bold -z-10">
                  {step.id}
                </div>
                <div className="text-6xl mb-6">{step.icon}</div>
                <h3 className="text-2xl font-serif font-bold text-mocha mb-4 font-serif">{step.title}</h3>
                <p className="text-text-mid leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-mocha text-cream overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gold mb-4">What Our Customers Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, index) => (
              <motion.div 
                key={t.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-mocha-light/20 border border-gold/20 p-10 rounded-card animate-float"
                style={{ animationDelay: `${index * 0.5}s` }}
              >
                <div className="flex gap-1 text-gold mb-6">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                </div>
                <p className="text-xl italic mb-8 leading-relaxed font-serif">"{t.text.replace(/"/g, '')}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gold flex items-center justify-center rounded-full text-mocha font-bold text-xl">
                    {t.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-gold">{t.author}</p>
                    <p className="text-sm opacity-60 uppercase tracking-tighter">{t.context}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Order CTA Banner */}
      <section id="custom-cta" className="py-20 bg-gradient-to-r from-blush via-mocha-light to-mocha relative overflow-hidden">
        {/* Twinkling stars */}
        {[...Array(10)].map((_, i) => (
          <div 
            key={i} 
            className="absolute text-cream animate-twinkle text-xl"
            style={{ 
              top: `${Math.random() * 100}%`, 
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
          >
            ✨
          </div>
        ))}
        
        <div className="max-w-4xl mx-auto px-4 text-center text-cream relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8">Have a Special Request? We Love a Challenge.</h2>
          <p className="text-xl opacity-90 mb-12 max-w-2xl mx-auto">
            From elaborate wedding tiers to sculpted novelty cakes — our bakers can bring any vision to life. 
            Get in touch and let's create something unforgettable.
          </p>
          <a 
            href="#contact" 
            className="inline-block bg-gold hover:bg-gold-light text-text-dark px-12 py-5 rounded-pill font-bold text-xl transition-all shadow-xl hover:scale-105"
          >
            Start Your Custom Order →
          </a>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-mocha mb-8">Baked with Passion Since 2016</h2>
              <div className="space-y-6 text-text-mid text-lg leading-relaxed">
                <p>
                  BakeCake was born in a small kitchen with a big dream: to make every celebration sweeter. 
                  What started as weekend bakes for friends and family quickly grew into a beloved local institution.
                </p>
                <p>
                  We believe every cake tells a story. Our team of skilled bakers and decorators pour creativity 
                  and care into every single creation — no two cakes are ever exactly alike.
                </p>
                <p>
                  We source only the finest ingredients: free-range eggs, Belgian chocolate, locally-milled flour, 
                  and seasonal fresh flowers. Quality you can taste in every bite.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-cream to-blush/40 p-12 rounded-card shadow-warm text-center relative"
            >
              <div className="text-gold text-4xl mb-6">🎂</div>
              <h3 className="text-3xl font-serif italic text-mocha mb-8">"Made with love. Baked to perfection."</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 bg-white/50 p-4 rounded-xl">
                  <span className="text-gold">✅</span>
                  <span className="font-bold text-mocha">All Natural Ingredients</span>
                </div>
                <div className="flex items-center gap-3 bg-white/50 p-4 rounded-xl">
                  <span className="text-gold">✅</span>
                  <span className="font-bold text-mocha">Custom Designs</span>
                </div>
                <div className="flex items-center gap-3 bg-white/50 p-4 rounded-xl">
                  <span className="text-gold">✅</span>
                  <span className="font-bold text-mocha">Fresh Daily</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-cream/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-mocha mb-4">Get in Touch or Place an Order</h2>
            <p className="text-text-mid text-lg">Fill in the form below and we'll get back to you within 24 hours.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 md:p-12 rounded-card shadow-warm"
            >
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-mocha font-bold text-sm uppercase">Full Name</label>
                  <input type="text" required className="bg-cream/30 border border-mocha/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/50" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-mocha font-bold text-sm uppercase">Email Address</label>
                  <input type="email" required className="bg-cream/30 border border-mocha/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/50" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-mocha font-bold text-sm uppercase">Phone Number</label>
                  <input type="tel" className="bg-cream/30 border border-mocha/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/50" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-mocha font-bold text-sm uppercase">Occasion Type</label>
                  <select className="bg-cream/30 border border-mocha/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/50">
                    <option>Birthday</option>
                    <option>Wedding</option>
                    <option>Anniversary</option>
                    <option>Corporate</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-mocha font-bold text-sm uppercase">Cake Size</label>
                  <select className="bg-cream/30 border border-mocha/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/50">
                    <option>6" serves 8–12</option>
                    <option>8" serves 15–20</option>
                    <option>10" serves 25–35</option>
                    <option>Custom Tier</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-mocha font-bold text-sm uppercase">Preferred Date</label>
                  <input type="date" required className="bg-cream/30 border border-mocha/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/50" />
                </div>
                <div className="flex flex-col gap-2 md:col-span-2">
                  <label className="text-mocha font-bold text-sm uppercase">Message / Design Ideas</label>
                  <textarea rows={4} className="bg-cream/30 border border-mocha/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/50"></textarea>
                </div>
                <div className="md:col-span-2 flex flex-col gap-4">
                  <p className="text-text-mid text-xs italic italic">Limited slots available this month! Get your request in soon.</p>
                  <button type="submit" className="bg-gold hover:bg-gold-light text-text-dark font-bold py-4 rounded-pill shadow-lg transition-transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2">
                    Send My Order Request <Send size={20} />
                  </button>
                </div>
              </form>
            </motion.div>

            {/* Contact Info */}
            <div className="flex flex-col gap-12">
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="bg-gold/20 p-4 rounded-full text-gold">
                    <MapPin />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-mocha mb-1">Address</h4>
                    <p className="text-text-mid">42 Baker Street, London, W1U 6TY</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="bg-gold/20 p-4 rounded-full text-gold">
                    <Phone />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-mocha mb-1">Phone</h4>
                    <p className="text-text-mid">+44 20 7946 0321</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="bg-gold/20 p-4 rounded-full text-gold">
                    <Mail />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-mocha mb-1">Email</h4>
                    <p className="text-text-mid">hello@bakecake.co.uk</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="bg-gold/20 p-4 rounded-full text-gold">
                    <Clock />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-mocha mb-1">Hours</h4>
                    <p className="text-text-mid">Mon–Sat: 8am – 6pm</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="text-xl font-bold text-mocha uppercase tracking-widest text-sm">Follow Our Sweet Journey</h4>
                <div className="flex gap-4">
                  <a href="#" className="w-14 h-14 bg-mocha text-cream flex items-center justify-center rounded-full hover:bg-gold transition-colors">
                    <Instagram />
                  </a>
                  <a href="#" className="w-14 h-14 bg-mocha text-cream flex items-center justify-center rounded-full hover:bg-gold transition-colors">
                    <Facebook />
                  </a>
                  <a href="#" className="w-14 h-14 bg-mocha text-cream flex items-center justify-center rounded-full hover:bg-gold transition-colors">
                    <MessageCircle />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-mocha text-cream pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="lg:col-span-1">
              <a href="#home" className="text-3xl font-serif font-bold text-gold mb-6 block">🎂 BakeCake</a>
              <p className="text-cream/70 mb-8 max-w-xs leading-relaxed italic">
                "Made with love. Baked to perfection." Handcrafted artisan cakes for your most special moments.
              </p>
              <div className="flex gap-4">
                <Instagram size={20} className="hover:text-gold cursor-pointer transition-colors" />
                <Facebook size={20} className="hover:text-gold cursor-pointer transition-colors" />
                <MessageCircle size={20} className="hover:text-gold cursor-pointer transition-colors" />
              </div>
            </div>

            <div>
              <h4 className="text-gold font-bold uppercase tracking-widest text-sm mb-6">Quick Links</h4>
              <ul className="space-y-4 text-cream/70">
                {navLinks.map(link => (
                  <li key={link.name}><a href={link.href} className="hover:text-gold transition-colors">{link.name}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-gold font-bold uppercase tracking-widest text-sm mb-6">Occasions</h4>
              <ul className="space-y-4 text-cream/70">
                <li><a href="#cakes" className="hover:text-gold transition-colors">Weddings</a></li>
                <li><a href="#cakes" className="hover:text-gold transition-colors">Birthdays</a></li>
                <li><a href="#cakes" className="hover:text-gold transition-colors">Corporate Events</a></li>
                <li><a href="#cakes" className="hover:text-gold transition-colors">Custom Designs</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-gold font-bold uppercase tracking-widest text-sm mb-6">Newsletter</h4>
              <p className="text-cream/70 mb-6 font-sm">Get cake inspo & exclusive offers delivered fresh to your inbox.</p>
              <div className="flex gap-2">
                <input type="email" placeholder="Email Address" className="bg-cream/10 border border-gold/20 rounded-pill px-6 py-3 flex-grow focus:outline-none focus:ring-1 focus:ring-gold" />
                <button className="bg-gold text-mocha font-bold px-6 py-3 rounded-pill hover:bg-gold-light transition-all">Subscribe</button>
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-gold/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-cream/50">
            <p>© 2025 BakeCake. All rights reserved. | Made with 🎂 in London</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-gold">Privacy Policy</a>
              <a href="#" className="hover:text-gold">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed bottom-10 right-10 z-[100] bg-mocha border-2 border-gold p-6 rounded-2xl shadow-2xl flex items-center gap-4"
          >
            <div className="text-3xl">🎂</div>
            <div>
              <h5 className="text-gold font-bold">Thank you!</h5>
              <p className="text-cream">We'll be in touch within 24 hours.</p>
            </div>
            <button onClick={() => setShowToast(false)} className="text-gold/50 hover:text-gold ml-4">
              <X size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Mobile CTA */}
      <AnimatePresence>
        {showMobileCTA && (
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="md:hidden fixed bottom-6 left-4 right-4 z-[60] bg-gold p-4 rounded-pill shadow-2xl flex items-center justify-between"
          >
            <a href="#contact" className="flex-grow flex items-center gap-3 text-mocha font-bold">
              <span>🎂</span> Ready to order? →
            </a>
            <button onClick={() => setShowMobileCTA(false)} className="bg-mocha/20 p-1.5 rounded-full">
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
