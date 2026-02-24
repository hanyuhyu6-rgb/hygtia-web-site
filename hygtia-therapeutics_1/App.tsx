
import React, { useState, useEffect } from 'react';
import { NavPage, PipelineItem } from './types';
import Logo from './components/Logo';
import PipelineChart from './components/PipelineChart';
import { 
  Menu, X, FlaskConical, Target, Package, 
  Linkedin, Facebook, Twitter, Instagram, 
  MapPin, Phone, Mail, ChevronRight, Play
} from 'lucide-react';

const PIPELINE_DATA: PipelineItem[] = [
  { id: '1', program: 'HY-001', indication: 'Inflammatory Disease (Dermatology)', phase: 4 },
  { id: '2', program: 'HY-002', indication: 'Autoimmune Disorder (Rheumatology)', phase: 2 },
  { id: '3', program: 'HY-003', indication: 'Fibrosis (Pulmonary)', phase: 1 },
  { id: '4', program: 'HY-004', indication: 'Oncology (Solid Tumors)', phase: 0 },
];

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<NavPage>(NavPage.HOME);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  // Close modal on ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsVideoModalOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const NavLink = ({ page, label }: { page: NavPage, label: string }) => (
    <button
      onClick={() => {
        setActivePage(page);
        setMobileMenuOpen(false);
        window.scrollTo(0,0);
      }}
      className={`text-sm font-medium transition-colors ${
        activePage === page ? 'text-green-600' : 'text-slate-600 hover:text-green-500'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex-shrink-0 flex items-center">
              <Logo />
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <NavLink page={NavPage.HOME} label="Home" />
              <NavLink page={NavPage.SCIENCE} label="Our Science" />
              <NavLink page={NavPage.PIPELINE} label="Our Pipeline" />
              <NavLink page={NavPage.ABOUT} label="About Us" />
              <NavLink page={NavPage.CONTACT} label="Contact" />
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-slate-600 hover:text-slate-900"
              >
                {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 px-4 py-6 space-y-4">
            <div className="flex flex-col space-y-4">
              <NavLink page={NavPage.HOME} label="Home" />
              <NavLink page={NavPage.SCIENCE} label="Our Science" />
              <NavLink page={NavPage.PIPELINE} label="Our Pipeline" />
              <NavLink page={NavPage.ABOUT} label="About Us" />
              <NavLink page={NavPage.CONTACT} label="Contact" />
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {activePage === NavPage.HOME && <HomePage setPage={setActivePage} />}
        {activePage === NavPage.SCIENCE && <SciencePage />}
        {activePage === NavPage.PIPELINE && (
          <PipelinePage 
            onWatchDemo={() => setIsVideoModalOpen(true)} 
            onPartnerClick={() => setActivePage(NavPage.CONTACT)}
          />
        )}
        {activePage === NavPage.CONTACT && <ContactPage />}
        {activePage === NavPage.ABOUT && <AboutPage />}
      </main>

      {/* Video Modal Overlay */}
      {isVideoModalOpen && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-in fade-in duration-300"
          role="dialog"
          aria-modal="true"
        >
          <div 
            className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm"
            onClick={() => setIsVideoModalOpen(false)}
          ></div>
          <div className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            <button 
              onClick={() => setIsVideoModalOpen(false)}
              className="absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
            >
              <X size={24} />
            </button>
            <iframe 
              className="w-full h-full"
              src="https://www.youtube.com/embed/6_pY_1-8j2A?autoplay=1" 
              title="Discovery Engine Platform Demo"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1">
              <Logo className="mb-6 scale-90 origin-left" />
              <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
                Hygtia Therapeutics is a clinical-stage biotechnology company dedicated to developing high-impact therapies for patients with unmet medical needs.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-800 mb-6 text-sm uppercase tracking-wider">Address</h4>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">
                1327 Innovation Way, Suite 400<br />
                Cambridge, MA 02142, USA
              </p>
              <div className="flex space-x-5">
                <a href="#" className="text-slate-400 hover:text-green-500 transition-colors"><Facebook size={18} /></a>
                <a href="#" className="text-slate-400 hover:text-green-500 transition-colors"><Twitter size={18} /></a>
                <a href="#" className="text-slate-400 hover:text-green-500 transition-colors"><Linkedin size={18} /></a>
                <a href="#" className="text-slate-400 hover:text-green-500 transition-colors"><Instagram size={18} /></a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-slate-800 mb-6 text-sm uppercase tracking-wider">Quick Links</h4>
              <ul className="space-y-3 text-sm">
                <li><button onClick={() => setActivePage(NavPage.HOME)} className="text-slate-500 hover:text-green-500">Home</button></li>
                <li><button onClick={() => setActivePage(NavPage.SCIENCE)} className="text-slate-500 hover:text-green-500">Our Science</button></li>
                <li><button onClick={() => setActivePage(NavPage.PIPELINE)} className="text-slate-500 hover:text-green-500">Our Pipeline</button></li>
                <li><button onClick={() => setActivePage(NavPage.ABOUT)} className="text-slate-500 hover:text-green-500">About Us</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-800 mb-6 text-sm uppercase tracking-wider">Support</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="text-slate-500 hover:text-green-500">Privacy Policy</a></li>
                <li><a href="#" className="text-slate-500 hover:text-green-500">Terms of Service</a></li>
                <li><a href="#" className="text-slate-500 hover:text-green-500">Contact Us</a></li>
                <li><a href="#" className="text-slate-500 hover:text-green-500">Media Kit</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center text-slate-400 text-[11px] tracking-wide font-medium">
            <p className="mb-4 md:mb-0">© 2024 HYGTIA THERAPEUTICS. ALL RIGHTS RESERVED.</p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-slate-600 transition-colors uppercase">Privacy Settings</a>
              <a href="#" className="hover:text-slate-600 transition-colors uppercase">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

/* --- Page Components --- */

const HomePage: React.FC<{ setPage: (p: NavPage) => void }> = ({ setPage }) => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-slate-900">
          <img 
            src="https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=2000" 
            alt="Biotech Hero" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-transparent to-transparent"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-8">
              PIONEERING <br />
              <span className="text-green-400">TRANSFORMATIVE</span> <br />
              THERAPIES.
            </h1>
            <button 
              onClick={() => setPage(NavPage.ABOUT)}
              className="bg-green-600 hover:bg-green-500 text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest text-sm transition-all shadow-lg shadow-green-900/40"
            >
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Summary About */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-800 mb-6 uppercase tracking-tight">About Us</h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                Hygtia Therapeutics is a biotech company dedicated to developing novel treatments for high unmet needs. We combine cutting-edge science with a patient-centric approach to accelerate the discovery of transformative medicines.
              </p>
              <button 
                onClick={() => setPage(NavPage.ABOUT)}
                className="flex items-center gap-2 text-green-600 font-bold uppercase text-sm group"
              >
                Read our story <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-green-50 rounded-2xl -z-10 group-hover:bg-green-100 transition-colors"></div>
              <img 
                src="https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=80&w=1000" 
                alt="Scientist at work" 
                className="rounded-xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mini Pipeline */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-4 uppercase tracking-tight">Our Pipeline</h2>
            <div className="w-20 h-1 bg-green-500 mx-auto"></div>
          </div>
          <PipelineChart items={PIPELINE_DATA.slice(0, 3)} showLegend={false} />
          <div className="text-center mt-12">
            <button 
              onClick={() => setPage(NavPage.PIPELINE)}
              className="border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white px-8 py-3 rounded-full font-bold uppercase text-sm transition-all"
            >
              View Full Pipeline
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

const SciencePage: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Sub-hero */}
      <section className="bg-slate-50 py-20 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Our Science & Technology</h1>
          <p className="text-xl text-slate-600 max-w-3xl">
            Pioneering Novel Therapeutics through Targeted Innovation and precision molecular engineering.
          </p>
        </div>
      </section>

      {/* Unique Approach */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-800 mb-8 uppercase tracking-tight">Our Unique Approach</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Hygtia Therapeutics employs a multi-omic approach to map complex disease pathways. By integrating genomic, proteomic, and clinical data, we identify high-probability targets that were previously considered "undruggable."
              </p>
              <ul className="space-y-4">
                {[
                  "Precision molecular targeting",
                  "AI-driven lead optimization",
                  "Dynamic biomarker validation",
                  "Modular drug delivery platforms"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white border border-slate-100 p-8 rounded-2xl shadow-sm flex items-center justify-center">
               <img 
                 src="https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&q=80&w=800" 
                 alt="Molecular Diagram"
                 className="w-full max-w-md rounded-lg shadow-lg"
               />
            </div>
          </div>
        </div>
      </section>

      {/* Tech Platforms */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-16 text-center">Technological Platform</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TechCard 
              icon={<Target size={32} className="text-green-600" />}
              title="Target Identification"
              desc="We leverage advanced CRISPR-based screening and computational biology to reveal hidden disease triggers."
            />
            <TechCard 
              icon={<FlaskConical size={32} className="text-green-600" />}
              title="Molecule Discovery"
              desc="Our automated lab environment accelerates the synthesis and testing of thousands of candidate compounds."
            />
            <TechCard 
              icon={<Package size={32} className="text-green-600" />}
              title="Formulation & Delivery"
              desc="Proprietary nanocarriers ensure active ingredients reach deep tissues while minimizing systemic side effects."
            />
          </div>
        </div>
      </section>

      {/* Research Areas */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-16 text-center">Research Focus Areas</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <FocusAreaCard 
              img="https://images.unsplash.com/photo-1532187863486-abf51ad94402?auto=format&fit=crop&q=80&w=400"
              title="Autoimmune"
              desc="Modulating hyper-active immune responses."
            />
            <FocusAreaCard 
              img="https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=400"
              title="Oncology"
              desc="Targeting tumor metabolism and microenvironments."
            />
            <FocusAreaCard 
              img="https://images.unsplash.com/photo-1511174511562-5f7f18b854c2?auto=format&fit=crop&q=80&w=400"
              title="Inflammation"
              desc="Resolution of chronic inflammation in tissue."
            />
            <FocusAreaCard 
              img="https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&q=80&w=400"
              title="Rare Disease"
              desc="Solving genetic challenges for small patient populations."
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const TechCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
    <div className="mb-6 bg-green-50 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-800 mb-4">{title}</h3>
    <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
  </div>
);

const FocusAreaCard = ({ img, title, desc }: { img: string, title: string, desc: string }) => (
  <div className="relative rounded-2xl overflow-hidden aspect-[4/5] group cursor-pointer shadow-lg">
    <img src={img} alt={title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
    <div className="absolute bottom-0 left-0 p-6">
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-white/70 text-sm">{desc}</p>
    </div>
  </div>
);

const PipelinePage: React.FC<{ onWatchDemo?: () => void, onPartnerClick?: () => void }> = ({ onWatchDemo, onPartnerClick }) => {
  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Our Therapeutic Pipeline</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Developing innovative therapies to address critical unmet medical needs across multiple therapeutic areas.
          </p>
        </div>
        <PipelineChart items={PIPELINE_DATA} />
        
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Discovery Engine Card */}
          <div className="bg-slate-50 p-12 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Discovery Engine</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-10 max-w-sm">
                Our early-stage portfolio is fueled by a proprietary platform that utilizes machine learning to scan structural protein databases for novel binding sites.
              </p>
            </div>
            <button 
              onClick={onWatchDemo}
              className="flex items-center gap-5 text-[11px] font-bold tracking-[0.1em] text-green-600 group uppercase"
            >
              <div className="w-14 h-14 bg-slate-100/50 rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:bg-green-50 transition-all border border-slate-200/50">
                <Play size={18} className="fill-green-600 ml-1" />
              </div>
              WATCH PLATFORM DEMO
            </button>
          </div>

          {/* Collaborate with Us Card */}
          <div className="bg-[#123e27] p-12 rounded-[2.5rem] shadow-xl flex flex-col justify-between text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
            <div>
              <h3 className="text-2xl font-bold text-green-400 mb-6">Collaborate with Us</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-10 max-w-sm">
                We are actively seeking strategic partnerships to advance our clinical assets and explore co-development opportunities in neurology and rare disease.
              </p>
            </div>
            <div className="flex justify-center">
              <button 
                onClick={onPartnerClick}
                className="bg-[#22c55e] hover:bg-[#16a34a] text-white px-10 py-4 rounded-full font-bold uppercase text-[11px] tracking-[0.15em] transition-all shadow-lg shadow-green-950/40 active:scale-95"
              >
                PARTNERING PORTAL
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ContactPage: React.FC = () => {
  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Contact Hygtia Therapeutics</h1>
          <p className="text-xl text-slate-600">We look forward to hearing from you.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-12">
            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-6 uppercase tracking-wider flex items-center gap-2">
                <MapPin className="text-green-600" size={20} /> Office Address
              </h3>
              <p className="text-slate-600 leading-relaxed">
                123 Innovation Way, Suite 400<br />
                Cambridge, MA 02142, USA
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-6 uppercase tracking-wider flex items-center gap-2">
                <Mail className="text-green-600" size={20} /> Email
              </h3>
              <a href="mailto:info@hygtia.com" className="text-green-600 hover:underline">info@hygtia.com</a>
            </div>

            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-6 uppercase tracking-wider flex items-center gap-2">
                <Phone className="text-green-600" size={20} /> Call Us
              </h3>
              <p className="text-slate-600">+1 (617) 555-0198</p>
            </div>

            {/* Simulated Map */}
            <div className="rounded-2xl overflow-hidden h-[300px] relative border border-slate-200">
               <img 
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=800" 
                alt="Map Placeholder" 
                className="w-full h-full object-cover grayscale opacity-60"
               />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 bg-green-600 rounded-full border-4 border-white shadow-xl animate-bounce"></div>
               </div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-2xl border border-slate-100">
            <h2 className="text-2xl font-bold mb-8">Send us a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">First Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 outline-none transition-all" placeholder="John" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 outline-none transition-all" placeholder="Doe" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Email Address</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 outline-none transition-all" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Subject</label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 outline-none transition-all bg-white">
                  <option>Inquiry - Partnerships</option>
                  <option>Inquiry - Career</option>
                  <option>Inquiry - Media</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 outline-none transition-all resize-none" placeholder="How can we help you?"></textarea>
              </div>
              <button className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-green-900/10">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

const AboutPage: React.FC = () => {
  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8">Our Mission</h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              At Hygtia Therapeutics, our mission is simple but profound: to rewrite the future of medicine through molecular innovation. We believe that every patient deserves a chance at a healthy life, regardless of the complexity of their condition.
            </p>
          </div>
          <img src="https://images.unsplash.com/photo-1582719471384-894fbb16e024?auto=format&fit=crop&q=80&w=1000" alt="Biotech Lab" className="rounded-2xl shadow-xl" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
          <div className="text-center">
            <div className="text-5xl font-bold text-green-600 mb-4">15+</div>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">Clinical Assets</p>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-green-600 mb-4">120+</div>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">Researchers</p>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-green-600 mb-4">40+</div>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">Global Patents</p>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-center mb-16">Our Leadership</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <TeamMember 
            name="Dr. Song Yang"
            role="Chief Executive Officer"
            img="https://i.postimg.cc/XY71hYdj/Song-Yang.png"
          />
          <TeamMember 
            name="Dr. Wang Ji"
            role="Chief Science Officer"
            img="https://i.postimg.cc/rwFZbwx8/Wang-Ji.jpg"
          />
          <TeamMember 
            name="Dr. Chen Qingying"
            role="Chief Operations Officer"
            img="https://i.postimg.cc/2S89JShr/Chen-Qingying.png"
          />
        </div>
      </div>
    </div>
  );
};

const TeamMember = ({ name, role, img }: { name: string, role: string, img: string }) => (
  <div className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-100 hover:shadow-lg transition-shadow">
    <img src={img} alt={name} className="w-32 h-32 rounded-full mx-auto mb-6 object-cover border-4 border-white shadow-md" />
    <h4 className="text-lg font-bold text-slate-800">{name}</h4>
    <p className="text-green-600 text-sm font-medium mb-4">{role}</p>
    <div className="flex justify-center gap-4 text-slate-400">
      <Linkedin size={18} className="hover:text-green-600 cursor-pointer" />
      <Twitter size={18} className="hover:text-green-600 cursor-pointer" />
    </div>
  </div>
);

export default App;
