import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import { ThemeProvider, useTheme } from 'next-themes';
import { Moon, Sun, Menu, X, Camera, Heart, Sparkles, Mail, Phone, Calendar, Instagram, Facebook, Twitter, ChevronLeft, ChevronRight } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import '@/App.css';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } },
  viewport: { once: true }
};

// Theme Toggle Component
const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="p-2 rounded-full hover:bg-foreground/5 transition-colors duration-300"
      aria-label="Toggle theme"
      data-testid="theme-toggle-btn"
    >
      {theme === 'dark' ? (
        <Sun className="w-5 h-5" strokeWidth={1.5} />
      ) : (
        <Moon className="w-5 h-5" strokeWidth={1.5} />
      )}
    </button>
  );
};

// Navigation Component
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
          isScrolled ? 'scale-95' : 'scale-100'
        }`}
        data-testid="main-navigation"
      >
        <div className="hidden md:flex items-center gap-8 rounded-full border border-border/40 bg-background/60 backdrop-blur-md px-8 py-4 shadow-lg">
          <button
            onClick={() => scrollToSection('home')}
            className="font-serif text-xl font-semibold tracking-tight hover:text-primary transition-colors duration-300"
            data-testid="nav-logo"
          >
            Deepak Photoshop
          </button>
          <div className="flex items-center gap-6">
            {navItems.slice(1).map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="font-sans text-sm tracking-wide hover:text-primary transition-colors duration-300"
                data-testid={`nav-${item.id}`}
              >
                {item.label}
              </button>
            ))}
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center justify-between rounded-full border border-border/40 bg-background/60 backdrop-blur-md px-6 py-3 shadow-lg">
          <button
            onClick={() => scrollToSection('home')}
            className="font-serif text-lg font-semibold"
            data-testid="mobile-nav-logo"
          >
            Deepak Photoshop
          </button>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2"
              aria-label="Toggle menu"
              data-testid="mobile-menu-toggle"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/95 backdrop-blur-lg z-40 md:hidden"
            data-testid="mobile-menu-overlay"
          >
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => scrollToSection(item.id)}
                  className="font-serif text-3xl hover:text-primary transition-colors duration-300"
                  data-testid={`mobile-nav-${item.id}`}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// Hero Section with Video Background
const Hero = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const [videoLoaded, setVideoLoaded] = useState(false);

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden" data-testid="hero-section">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          onLoadedData={() => setVideoLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            videoLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          data-testid="hero-video"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-wedding-couple-walking-on-beach-sunset-4066-large.mp4"
            type="video/mp4"
          />
        </video>
        {/* Fallback Image */}
        <div
          className={`absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000 ${
            videoLoaded ? 'opacity-0' : 'opacity-100'
          }`}
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1718421280278-4402ea0c00eb?crop=entropy&cs=srgb&fm=jpg&q=85)'
          }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60 dark:from-black/60 dark:via-black/40 dark:to-black/80" />
      </div>

      {/* Content */}
      <motion.div style={{ y }} className="relative h-full flex items-center justify-center">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="inline-block mb-6"
            >
              <span className="font-display text-xs uppercase tracking-widest text-white/90 bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full border border-white/20">
                Wedding Photography
              </span>
            </motion.div>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight mb-6 leading-tight">
              Capturing Love Stories<br />
              <span className="italic">That Last Forever</span>
            </h1>
            <p className="font-sans text-lg sm:text-xl text-white/90 max-w-2xl mx-auto mb-10 tracking-wide">
              Timeless moments, beautifully preserved. Specializing in pre-wedding, wedding, and post-wedding photography.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' })}
                className="rounded-full px-8 py-4 bg-white text-black hover:scale-105 transition-transform duration-300 font-medium shadow-2xl"
                data-testid="hero-view-portfolio-btn"
              >
                View Our Work
              </button>
              <button
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                className="rounded-full px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-black transition-all duration-300 font-medium"
                data-testid="hero-book-consultation-btn"
              >
                Book a Consultation
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-2"
        >
          <motion.div className="w-1.5 h-1.5 bg-white rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

// About Section
const About = () => {
  return (
    <section id="about" className="py-24 sm:py-32 px-6 bg-background" data-testid="about-section">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div {...fadeInUp}>
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/10 rounded-2xl blur-2xl" />
              <img
                src="https://images.unsplash.com/photo-1745847768366-d44dcef9ef35?crop=entropy&cs=srgb&fm=jpg&q=85"
                alt="Deepak Photographer"
                className="relative rounded-2xl shadow-2xl w-full h-[500px] object-cover"
                data-testid="about-image"
              />
            </div>
          </motion.div>

          <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
            <span className="font-display text-xs uppercase tracking-widest text-primary mb-4 block">
              About Us
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Crafting <span className="italic">Timeless</span> Memories
            </h2>
            <div className="space-y-4 text-foreground/80 font-sans tracking-wide leading-relaxed">
              <p>
                Welcome to Deepak Photoshop, where every frame tells a story of love, laughter, and cherished moments. 
                With over a decade of experience in wedding photography, we specialize in capturing the authentic emotions 
                that make your special day truly unforgettable.
              </p>
              <p>
                Our approach combines cinematic artistry with documentary-style storytelling, ensuring that every glance, 
                every tear, and every smile is preserved in stunning detail. We believe that your wedding photos should 
                feel as magical as the day itself.
              </p>
              <p>
                From intimate pre-wedding sessions to grand celebration coverage and relaxed post-wedding shoots, we're 
                committed to delivering photographs that you'll treasure for a lifetime.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-8">
              <div>
                <div className="font-serif text-4xl font-bold text-primary mb-1">500+</div>
                <div className="font-sans text-sm text-foreground/60 uppercase tracking-wider">Weddings Captured</div>
              </div>
              <div>
                <div className="font-serif text-4xl font-bold text-primary mb-1">10+</div>
                <div className="font-sans text-sm text-foreground/60 uppercase tracking-wider">Years Experience</div>
              </div>
              <div>
                <div className="font-serif text-4xl font-bold text-primary mb-1">100%</div>
                <div className="font-sans text-sm text-foreground/60 uppercase tracking-wider">Happy Couples</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Services Section
const Services = () => {
  const services = [
    {
      icon: Heart,
      title: 'Pre-Wedding Shoots',
      description: 'Romantic engagement and pre-wedding photography sessions that capture the excitement and anticipation of your upcoming celebration. Perfect for save-the-date cards and wedding invitations.',
      image: 'https://images.unsplash.com/photo-1575401474138-1669ed9ba5f9?crop=entropy&cs=srgb&fm=jpg&q=85',
      features: ['Outdoor & Studio Sessions', 'Couple Styling Guidance', 'Multiple Locations', '100+ Edited Photos']
    },
    {
      icon: Camera,
      title: 'Wedding Day Coverage',
      description: 'Comprehensive coverage of your big day from preparation to reception. Our team ensures every precious moment is beautifully documented with both candid and posed photography.',
      image: 'https://images.unsplash.com/photo-1694436247586-eb2c7c4e3b80?crop=entropy&cs=srgb&fm=jpg&q=85',
      features: ['Full Day Coverage', 'Cinematic Approach', 'Candid & Traditional', '500+ Edited Photos']
    },
    {
      icon: Sparkles,
      title: 'Post-Wedding Shoots',
      description: 'Relaxed couple portraits and honeymoon-style photography sessions. Celebrate your new journey together with beautiful, stress-free photo sessions in stunning locations.',
      image: 'https://images.unsplash.com/photo-1747885592890-e68410d519f0?crop=entropy&cs=srgb&fm=jpg&q=85',
      features: ['Relaxed Atmosphere', 'Destination Shoots', 'Creative Concepts', '80+ Edited Photos']
    }
  ];

  return (
    <section id="services" className="py-24 sm:py-32 px-6 bg-muted/30" data-testid="services-section">
      <div className="max-w-7xl mx-auto">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <span className="font-display text-xs uppercase tracking-widest text-primary mb-4 block">
            Our Services
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Every <span className="italic">Chapter</span> of Your Love Story
          </h2>
          <p className="font-sans text-lg text-foreground/70 max-w-2xl mx-auto tracking-wide">
            From the first butterflies to happily ever after, we're here to capture it all with artistry and care.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border/40 hover:border-primary/40 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10"
              data-testid={`service-card-${index}`}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 p-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                  <service.icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-serif text-2xl font-semibold mb-3 tracking-tight">
                  {service.title}
                </h3>
                <p className="font-sans text-foreground/70 mb-4 leading-relaxed text-sm">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-foreground/60">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                  className="w-full rounded-full py-3 border border-foreground/20 hover:bg-foreground hover:text-background transition-all duration-300 font-medium text-sm"
                  data-testid={`service-learn-more-${index}`}
                >
                  Learn More
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Portfolio Gallery
const Portfolio = () => {
  const [filter, setFilter] = useState('all');
  
  const portfolioItems = [
    { id: 1, category: 'pre-wedding', image: 'https://images.unsplash.com/photo-1589144044802-567f743dd649?crop=entropy&cs=srgb&fm=jpg&q=85', title: 'Sunset Romance' },
    { id: 2, category: 'wedding', image: 'https://images.unsplash.com/photo-1762708594060-44b067ddfa2f?crop=entropy&cs=srgb&fm=jpg&q=85', title: 'Ceremony Moments' },
    { id: 3, category: 'post-wedding', image: 'https://images.unsplash.com/photo-1732382381262-d422bf31e144?crop=entropy&cs=srgb&fm=jpg&q=85', title: 'Blissful Beginning' },
    { id: 4, category: 'wedding', image: 'https://images.unsplash.com/photo-1747885592890-e68410d519f0?crop=entropy&cs=srgb&fm=jpg&q=85', title: 'Grand Celebration' },
    { id: 5, category: 'pre-wedding', image: 'https://images.unsplash.com/photo-1575401474138-1669ed9ba5f9?crop=entropy&cs=srgb&fm=jpg&q=85', title: 'Love in Bloom' },
    { id: 6, category: 'post-wedding', image: 'https://images.unsplash.com/photo-1718421280278-4402ea0c00eb?crop=entropy&cs=srgb&fm=jpg&q=85', title: 'Forever Together' },
  ];

  const filteredItems = filter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === filter);

  const filters = [
    { value: 'all', label: 'All' },
    { value: 'pre-wedding', label: 'Pre-Wedding' },
    { value: 'wedding', label: 'Wedding' },
    { value: 'post-wedding', label: 'Post-Wedding' }
  ];

  return (
    <section id="portfolio" className="py-24 sm:py-32 px-6 bg-background" data-testid="portfolio-section">
      <div className="max-w-7xl mx-auto">
        <motion.div {...fadeInUp} className="text-center mb-12">
          <span className="font-display text-xs uppercase tracking-widest text-primary mb-4 block">
            Portfolio
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Our <span className="italic">Beautiful</span> Work
          </h2>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          {...fadeInUp}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`rounded-full px-6 py-2 font-sans text-sm tracking-wide transition-all duration-300 ${
                filter === f.value
                  ? 'bg-foreground text-background'
                  : 'border border-border hover:border-foreground/40'
              }`}
              data-testid={`filter-${f.value}`}
            >
              {f.label}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid - Tetris Style */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            data-testid="portfolio-grid"
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`group relative overflow-hidden rounded-2xl cursor-pointer ${
                  index === 0 || index === 5 ? 'lg:col-span-2 lg:row-span-2' : ''
                }`}
                data-testid={`portfolio-item-${item.id}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-500" />
                  
                  {/* Overlay Content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <h3 className="font-serif text-white text-2xl font-semibold mb-2">
                      {item.title}
                    </h3>
                    <span className="font-display text-xs uppercase tracking-widest text-white/80">
                      {item.category.replace('-', ' ')}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

// Testimonials Section
const Testimonials = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const testimonials = [
    {
      name: 'Priya & Rahul',
      text: 'Deepak captured our wedding day so beautifully! Every photo tells a story, and we couldn\'t be happier with the results. The attention to detail and creative angles made our album truly special.',
      image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=150&h=150&fit=crop'
    },
    {
      name: 'Anita & Karan',
      text: 'From our pre-wedding shoot to the big day, the experience was seamless. The team made us feel comfortable and natural. The photos are absolutely stunning and captured our love perfectly.',
      image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=150&h=150&fit=crop'
    },
    {
      name: 'Sneha & Arjun',
      text: 'Choosing Deepak Photoshop was the best decision! The professionalism, creativity, and passion shine through in every photograph. Our wedding album is a true work of art.',
      image: 'https://images.unsplash.com/photo-1537511446984-935f663eb1f4?w=150&h=150&fit=crop'
    }
  ];

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on('select', onSelect);
    onSelect();

    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);

  const scrollPrev = () => emblaApi?.scrollPrev();
  const scrollNext = () => emblaApi?.scrollNext();

  return (
    <section id="testimonials" className="py-24 sm:py-32 px-6 bg-muted/30" data-testid="testimonials-section">
      <div className="max-w-6xl mx-auto">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <span className="font-display text-xs uppercase tracking-widest text-primary mb-4 block">
            Testimonials
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Words from <span className="italic">Happy</span> Couples
          </h2>
        </motion.div>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef} data-testid="testimonials-carousel">
            <div className="flex">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="flex-[0_0_100%] min-w-0 px-4">
                  <motion.div
                    {...fadeInUp}
                    className="bg-card rounded-2xl p-8 sm:p-12 border border-border/40 shadow-lg"
                  >
                    <div className="flex flex-col items-center text-center">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-20 h-20 rounded-full object-cover mb-6 border-4 border-primary/20"
                      />
                      <p className="font-sans text-lg sm:text-xl text-foreground/80 leading-relaxed mb-6 italic max-w-3xl">
                        "{testimonial.text}"
                      </p>
                      <h4 className="font-serif text-2xl font-semibold text-primary">
                        {testimonial.name}
                      </h4>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={scrollPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-12 p-3 rounded-full bg-background/80 backdrop-blur-sm border border-border hover:bg-foreground hover:text-background transition-all duration-300 shadow-lg"
            aria-label="Previous testimonial"
            data-testid="testimonial-prev-btn"
          >
            <ChevronLeft className="w-6 h-6" strokeWidth={1.5} />
          </button>
          <button
            onClick={scrollNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-12 p-3 rounded-full bg-background/80 backdrop-blur-sm border border-border hover:bg-foreground hover:text-background transition-all duration-300 shadow-lg"
            aria-label="Next testimonial"
            data-testid="testimonial-next-btn"
          >
            <ChevronRight className="w-6 h-6" strokeWidth={1.5} />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => emblaApi?.scrollTo(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === selectedIndex ? 'bg-primary w-8' : 'bg-border'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
                data-testid={`testimonial-dot-${index}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Contact Form
const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    shootType: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.date) newErrors.date = 'Event date is required';
    if (!formData.shootType) newErrors.shootType = 'Please select a shoot type';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      setTimeout(() => {
        setFormData({ name: '', email: '', phone: '', date: '', shootType: '', message: '' });
        setSubmitted(false);
      }, 3000);
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32 px-6 bg-background" data-testid="contact-section">
      <div className="max-w-6xl mx-auto">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <span className="font-display text-xs uppercase tracking-widest text-primary mb-4 block">
            Get in Touch
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Let's Create <span className="italic">Magic</span> Together
          </h2>
          <p className="font-sans text-lg text-foreground/70 max-w-2xl mx-auto tracking-wide">
            Ready to book your session? Fill out the form below, and we'll get back to you within 24 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div {...fadeInUp} className="space-y-8">
            <div>
              <h3 className="font-serif text-3xl font-semibold mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Mail className="w-5 h-5 text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="font-sans text-sm text-foreground/60 mb-1">Email</div>
                    <a href="mailto:hello@deepakphotoshop.com" className="font-sans text-foreground hover:text-primary transition-colors">
                      hello@deepakphotoshop.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Phone className="w-5 h-5 text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="font-sans text-sm text-foreground/60 mb-1">Phone</div>
                    <a href="tel:+911234567890" className="font-sans text-foreground hover:text-primary transition-colors">
                      +91 123 456 7890
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-serif text-xl font-semibold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-muted hover:bg-primary hover:text-background rounded-full transition-all duration-300"
                  aria-label="Instagram"
                  data-testid="social-instagram"
                >
                  <Instagram className="w-5 h-5" strokeWidth={1.5} />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-muted hover:bg-primary hover:text-background rounded-full transition-all duration-300"
                  aria-label="Facebook"
                  data-testid="social-facebook"
                >
                  <Facebook className="w-5 h-5" strokeWidth={1.5} />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-muted hover:bg-primary hover:text-background rounded-full transition-all duration-300"
                  aria-label="Twitter"
                  data-testid="social-twitter"
                >
                  <Twitter className="w-5 h-5" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
            <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full bg-transparent border-b-2 border-foreground/20 focus:border-primary py-3 px-0 outline-none transition-colors duration-300 font-sans"
                  data-testid="contact-name-input"
                />
                {errors.name && <p className="text-destructive text-sm mt-1">{errors.name}</p>}
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  className="w-full bg-transparent border-b-2 border-foreground/20 focus:border-primary py-3 px-0 outline-none transition-colors duration-300 font-sans"
                  data-testid="contact-email-input"
                />
                {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
              </div>

              <div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  className="w-full bg-transparent border-b-2 border-foreground/20 focus:border-primary py-3 px-0 outline-none transition-colors duration-300 font-sans"
                  data-testid="contact-phone-input"
                />
                {errors.phone && <p className="text-destructive text-sm mt-1">{errors.phone}</p>}
              </div>

              <div>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b-2 border-foreground/20 focus:border-primary py-3 px-0 outline-none transition-colors duration-300 font-sans"
                  data-testid="contact-date-input"
                />
                {errors.date && <p className="text-destructive text-sm mt-1">{errors.date}</p>}
              </div>

              <div>
                <select
                  name="shootType"
                  value={formData.shootType}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b-2 border-foreground/20 focus:border-primary py-3 px-0 outline-none transition-colors duration-300 font-sans"
                  data-testid="contact-shoottype-select"
                >
                  <option value="">Select Shoot Type</option>
                  <option value="pre-wedding">Pre-Wedding</option>
                  <option value="wedding">Wedding</option>
                  <option value="post-wedding">Post-Wedding</option>
                </select>
                {errors.shootType && <p className="text-destructive text-sm mt-1">{errors.shootType}</p>}
              </div>

              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your vision..."
                  rows="4"
                  className="w-full bg-transparent border-b-2 border-foreground/20 focus:border-primary py-3 px-0 outline-none transition-colors duration-300 font-sans resize-none"
                  data-testid="contact-message-textarea"
                />
                {errors.message && <p className="text-destructive text-sm mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="w-full rounded-full px-8 py-4 bg-foreground text-background hover:scale-105 transition-transform duration-300 font-medium shadow-lg"
                data-testid="contact-submit-btn"
              >
                Book a Consultation
              </button>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-primary font-sans"
                  data-testid="form-success-message"
                >
                  Thank you! We'll get back to you soon.
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="py-12 px-6 bg-muted/30 border-t border-border" data-testid="footer">
      <div className="max-w-7xl mx-auto text-center">
        <h3 className="font-serif text-2xl font-bold mb-2">Deepak Photoshop</h3>
        <p className="font-sans text-sm text-foreground/60 mb-6">
          Capturing timeless moments since 2014
        </p>
        <p className="font-sans text-xs text-foreground/40">
          © {new Date().getFullYear()} Deepak Photoshop. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

// Main App Component
const AppContent = () => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="overflow-x-hidden">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
};

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
