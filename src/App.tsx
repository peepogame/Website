import { motion } from 'motion/react';
import { ArrowRight, CheckCircle, Briefcase, Star, Shield } from 'lucide-react';

function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[var(--color-cta)] rounded-lg flex items-center justify-center text-white font-bold">A</div>
            <span className="font-bold text-xl text-[var(--color-primary)]">Avyra</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium text-[var(--color-text)] hover:text-[var(--color-cta)] transition-colors">Projects</a>
            <a href="#" className="text-sm font-medium text-[var(--color-text)] hover:text-[var(--color-cta)] transition-colors">Validation</a>
            <a href="#" className="text-sm font-medium text-[var(--color-text)] hover:text-[var(--color-cta)] transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-sm font-medium text-[var(--color-text)] hover:text-[var(--color-cta)] transition-colors hidden sm:block">Sign In</button>
            <button className="bg-[var(--color-primary)] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#1E293B] transition-colors">Get Started</button>
          </div>
        </div>
      </div>
    </nav>
  );
}

const Hero = () => {
  return (
    <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-[var(--color-primary)] mb-6 leading-tight">
            Build Smarter.<br/>
            Get Hired.
          </h1>
          <p className="text-lg text-[var(--color-text)] mb-8 max-w-lg opacity-80 leading-relaxed">
            Complete real-world projects curated by top companies. Get expert validation and build a portfolio that stands out, even without professional experience.
          </p>
          <div className="flex flex-wrap gap-4 mb-12">
            <button className="bg-[var(--color-accent)] text-white px-8 py-3 rounded-[12px] font-semibold hover:bg-blue-600 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(59,130,246,0.3)] transition-all duration-300 flex items-center gap-2">
              Get Started Today
            </button>
            <button className="bg-white text-[var(--color-primary)] px-8 py-3 rounded-[12px] font-semibold hover:bg-gray-50 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-300 border border-gray-200 flex items-center gap-2">
              Learn More <ArrowRight size={18} />
            </button>
          </div>
          
          <div>
            <p className="text-sm font-medium text-gray-500 mb-4">We collaborate with 100+ companies</p>
            <div className="flex items-center gap-6 opacity-60 grayscale">
              <span className="font-bold text-lg">Airtable</span>
              <span className="font-bold text-lg italic">braze</span>
              <span className="font-bold text-lg">Discord</span>
              <span className="font-bold text-lg">Contentful</span>
            </div>
          </div>
        </motion.div>

        {/* Right Content - Floating Cards */}
        <div className="relative h-[500px] hidden lg:block">
          {/* Main Image/Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="absolute top-10 right-10 w-80 bg-white rounded-2xl shadow-xl p-4 z-10 border border-gray-100"
          >
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Student" className="rounded-xl mb-4 object-cover h-48 w-full" />
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-bold text-[var(--color-primary)]">Sarah Jenkins</h3>
                <p className="text-sm text-gray-500">UX Design Portfolio</p>
              </div>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-md font-semibold">Validated</span>
            </div>
            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100">
              <img src="https://i.pravatar.cc/100?img=5" className="w-6 h-6 rounded-full" alt="Reviewer" />
              <p className="text-xs text-gray-600">Reviewed by <span className="font-semibold">Senior Designer @ Stripe</span></p>
            </div>
          </motion.div>

          {/* Floating Elements */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute top-20 left-0 bg-white p-4 rounded-xl shadow-lg border border-gray-100 z-20 flex items-center gap-4 w-64"
          >
            <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-[var(--color-accent)]">
              <Briefcase size={20} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Project Completed</p>
              <p className="font-bold text-[var(--color-primary)] text-sm">Fintech Dashboard</p>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-20 left-10 bg-white p-4 rounded-xl shadow-lg border border-gray-100 z-20 flex items-center gap-4 w-64"
          >
            <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-500">
              <Shield size={20} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Expert Review</p>
              <p className="font-bold text-[var(--color-primary)] text-sm">Meets Standards</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-20 bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-cta)] rounded-2xl p-8 md:p-10 text-white flex flex-col md:flex-row justify-between items-center shadow-xl shadow-blue-900/10"
      >
        <div className="text-center md:text-left mb-6 md:mb-0">
          <h2 className="text-4xl md:text-5xl font-bold mb-2">100K+</h2>
          <p className="text-blue-100 font-medium">Projects Completed</p>
        </div>
        <div className="w-full md:w-px h-px md:h-16 bg-blue-400/50 mb-6 md:mb-0"></div>
        <div className="text-center md:text-left mb-6 md:mb-0">
          <h2 className="text-4xl md:text-5xl font-bold mb-2">99%</h2>
          <p className="text-blue-100 font-medium">Validation Rate</p>
        </div>
        <div className="w-full md:w-px h-px md:h-16 bg-blue-400/50 mb-6 md:mb-0"></div>
        <div className="text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-bold mb-2">#1</h2>
          <p className="text-blue-100 font-medium">Portfolio Builder</p>
        </div>
      </motion.div>
    </section>
  );
}

const Features = () => {
  const features = [
    {
      icon: <Briefcase size={24} />,
      title: "Real-World Projects",
      description: "Complete projects curated by startups and established companies. Solve actual business problems, not just textbook exercises."
    },
    {
      icon: <CheckCircle size={24} />,
      title: "Expert Validation",
      description: "Submit your work for review. Experts from partner organizations validate your submissions to ensure they meet professional standards."
    },
    {
      icon: <Star size={24} />,
      title: "Industry-Ready Portfolio",
      description: "Showcase validated projects to employers. Prove your skills and stand out from the crowd, even without prior work experience."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-[var(--color-primary)] mb-4">How It Works</h2>
          <p className="text-[var(--color-text)] opacity-70 max-w-2xl mx-auto">Build your portfolio in three simple steps. Get the experience you need to land your dream job.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.4, 0, 0.2, 1] }}
              className="bg-[var(--color-background)] p-8 rounded-[16px] border border-gray-100 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:border-blue-100 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-[var(--color-cta)] mb-6 group-hover:scale-110 transition-transform duration-300">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold text-[var(--color-primary)] mb-3">{f.title}</h3>
              <p className="text-[var(--color-text)] opacity-70 leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

const SocialProof = () => {
  const projects = [
    { title: "ScaleHub - Startup Landing Page", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { title: "SignUp Flow Redesign", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { title: "Spotlight - SAAS Landing Page", image: "https://images.unsplash.com/photo-1555421689-491a97ff2040?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { title: "Afterglow - AI Agent Landing Page", image: "https://images.unsplash.com/photo-1558655146-d09347e92766?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { title: "Fintech Dashboard UI", image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { title: "E-commerce App Concept", image: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }
  ];

  return (
    <section className="py-24 bg-[#111827] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Your Work. Supercharged by Experts.</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">See the projects our students have built and gotten validated by industry experts.</p>
        </div>

        {/* Carousel-like display */}
        <div className="flex gap-6 overflow-x-auto pb-8 snap-x custom-scrollbar">
          {projects.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="min-w-[300px] md:min-w-[350px] bg-[#1F2937] rounded-2xl border border-gray-800 snap-center hover:bg-gray-800 transition-colors overflow-hidden group cursor-pointer"
            >
              <div className="h-48 bg-gray-800 relative overflow-hidden">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100" />
              </div>
              <div className="p-5">
                <h3 className="text-sm font-semibold text-gray-300 group-hover:text-white transition-colors">{p.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Logos */}
        <div className="mt-16 pt-10 text-center">
          <p className="text-gray-500 text-sm font-medium mb-8">Trusted by 1.5 Million humans and leading companies</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="text-xl font-bold">replit</span>
            <span className="text-xl font-bold">chatandbuild</span>
            <span className="text-xl font-bold">Apple</span>
            <span className="text-xl font-bold">NETFLIX</span>
            <span className="text-xl font-bold">Walmart</span>
            <span className="text-xl font-bold font-serif italic">Disney</span>
            <span className="text-xl font-bold">Deloitte.</span>
            <span className="text-xl font-bold">amazon</span>
          </div>
        </div>
      </div>
    </section>
  )
}

const CTA = () => {
  return (
    <section className="py-24 bg-[var(--color-background)] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border-beam bg-white p-12 rounded-3xl shadow-xl relative z-10"
        >
          <div className="relative z-10">
            <h2 className="text-4xl font-bold text-[var(--color-primary)] mb-6">Ready to build your portfolio?</h2>
            <p className="text-lg text-[var(--color-text)] opacity-70 mb-8 max-w-2xl mx-auto">
              Join thousands of students who have landed their dream jobs by proving their skills through validated real-world projects.
            </p>
            <button className="bg-[var(--color-primary)] text-white px-10 py-4 rounded-[12px] font-bold text-lg hover:bg-[#1E293B] hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
              Start Your First Project
            </button>
            <p className="mt-4 text-sm text-gray-500">Professional review starts at just $10.</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center gap-2 mb-4 md:mb-0">
          <div className="w-6 h-6 bg-[var(--color-cta)] rounded flex items-center justify-center text-white font-bold text-xs">A</div>
          <span className="font-bold text-[var(--color-primary)]">Avyra</span>
        </div>
        <div className="flex gap-6 text-sm text-gray-500">
          <a href="#" className="hover:text-[var(--color-cta)]">Terms</a>
          <a href="#" className="hover:text-[var(--color-cta)]">Privacy</a>
          <a href="#" className="hover:text-[var(--color-cta)]">Contact</a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <SocialProof />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
