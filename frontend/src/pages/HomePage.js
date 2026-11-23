import { Link } from "react-router-dom";
import TreasuryCalculator from "@/components/TreasuryCalculator";
import {
  TrendingUp,
  Rocket,
  Building2,
  ArrowRight,
  Shield,
  Award,
  Users,
  BarChart3,
  Clock,
  Zap,
  CheckCircle,
  Globe,
  Briefcase,
} from "lucide-react";
import { useState, useEffect } from "react";
import useSEO from "@/hooks/useSEO";

const rotatingWords = [
  "Multi-Family Office Platform",
  "FinTech",
  "Portfolio Intelligence",
  "Treasury Management",
];

const faqs = [
  { q: "How does Finofiii work?", a: "Finofiii helps you deploy your idle current account balance into SEBI-regulated liquid and debt mutual funds via BSE StAR MF, while maintaining T+1 liquidity. Returns are market-linked and not guaranteed." },
  { q: "Is my money safe?", a: "Your money never touches Finofiii's account. All investments go directly to SEBI-regulated AMCs through the BSE StAR MF execution channel with daily NAV declarations." },
  { q: "What's the minimum investment?", a: "Treasury Management starts at ₹1 Crore. Founders from ₹100 (MFs) to ₹1 Cr (PMS/AIF). Family Office requires ₹25 Cr+ net worth." },
  { q: "How quickly can I withdraw?", a: "Liquid funds offer T+1 liquidity — money back in 1-3 business days. Some schemes offer instant redemption up to ₹50,000." },
  { q: "What are your fees?", a: "We do not charge investors any fee for mutual fund transactions. As an AMFI-registered Mutual Fund Distributor (ARN-176236), we deal in Regular Plans only and earn a trail commission paid by the AMCs — not by you. Commission disclosure is made to clients at the time of investment. Family Office uses a transparent fee-for-service model." },
];

const PAGE_PUBLISHED = "2024-01-01";
const PAGE_MODIFIED = new Date().toISOString().split("T")[0];

const HomePage = () => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useSEO({
    title: "Finofiii | Global Treasury & Multi-Family Office Platform",
    description:
      "Finofiii is a global treasury & multi-family office platform for Indian businesses and founders. Put idle current-account cash to work through SEBI-regulated mutual funds with T+1 liquidity. AMFI registered, ARN-176236.",
    canonical: "https://finofiii.com/",
    ogImage: "https://finofiii.com/logo.png",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://finofiii.com/#organization",
          name: "Finofiii Fintech Private Limited",
          alternateName: "Finofiii",
          url: "https://finofiii.com",
          logo: "https://finofiii.com/logo.png",
          description:
            "Global treasury & multi-family office platform — built by career asset managers.",
          foundingDate: "2021",
          email: "care@finofii.com",
          telephone: "+91-9311361888",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Unit No-806, Tower 1, Assotech Business Cresterra, Sector 135",
            addressLocality: "Noida",
            addressRegion: "Uttar Pradesh",
            postalCode: "201301",
            addressCountry: "IN",
          },
          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+91-9311361888",
            contactType: "customer service",
            email: "care@finofii.com",
            areaServed: "IN",
            availableLanguage: ["en", "hi"],
          },
          sameAs: [
            "https://www.linkedin.com/company/finofii-fintech-private-limited/home/",
            "https://www.instagram.com/thefinofiii/",
            "https://www.facebook.com/finofiii/",
          ],
        },
        {
          "@type": "WebSite",
          "@id": "https://finofiii.com/#website",
          url: "https://finofiii.com",
          name: "Finofiii",
          publisher: { "@id": "https://finofiii.com/#organization" },
          inLanguage: "en-IN",
        },
        {
          "@type": "WebPage",
          "@id": "https://finofiii.com/#webpage",
          url: "https://finofiii.com/",
          name: "Finofiii | Global Treasury & Multi-Family Office Platform",
          isPartOf: { "@id": "https://finofiii.com/#website" },
          about: { "@id": "https://finofiii.com/#organization" },
          datePublished: PAGE_PUBLISHED,
          dateModified: PAGE_MODIFIED,
          inLanguage: "en-IN",
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: ["h1", "h2", ".speakable-intro"],
          },
        },
        {
          "@type": "FAQPage",
          "@id": "https://finofiii.com/#faq",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
      ],
    },
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentWordIndex((prev) => (prev + 1) % rotatingWords.length);
        setIsVisible(true);
      }, 500);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900 text-white py-32 md:py-40 overflow-hidden" data-testid="hero-section">
        {/* Subtle ambient glow */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-blue-500/10 rounded-full filter blur-[120px]"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-amber-500/10 rounded-full filter blur-[100px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 style={{fontSize: 'clamp(2.5rem, 5vw, 72px)'}} className="font-extrabold mb-8 leading-[0.95] tracking-tighter">
              <span className="text-white">Global Treasury &</span>
              <br />
              <span
                className={`inline-block bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent transition-all duration-500 ease-in-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                {rotatingWords[currentWordIndex]}
              </span>
            </h1>
            <p className="speakable-intro text-lg md:text-xl mb-5 text-blue-100/80 max-w-4xl mx-auto font-light tracking-wide">
              Finofiii is a global treasury and multi-family office platform that helps Indian businesses put idle current-account cash to work through SEBI-regulated mutual funds, with T+1 liquidity.
            </p>
            <p className="text-2xl mb-3 max-w-3xl mx-auto font-semibold italic text-amber-300">
              "Higher Interest is in Your Best Interest"
            </p>
            <p className="text-lg mb-10 text-blue-100/70 max-w-3xl mx-auto">
              Put your idle cash to work | ₹2,800 Cr Investments | 1,000+ Businesses Trust Us
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <a
                href="https://platform.finofii.com/app/#/login"
                className="px-10 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-lg font-bold text-lg hover:from-amber-600 hover:to-amber-700 transition-all shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50 transform hover:scale-[1.02]"
                data-testid="start-earning-btn"
              >
                Start Earning Today
              </a>
              <Link
                to="/treasury"
                className="px-10 py-4 bg-white/10 backdrop-blur-sm text-white rounded-lg font-semibold text-lg hover:bg-white/20 transition-all border border-white/30 hover:border-white/50"
                data-testid="calculate-returns-btn"
              >
                Calculate Returns
              </Link>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); if (window.Calendly) window.Calendly.initPopupWidget({url: 'https://calendly.com/ms--165'}); }}
                className="px-10 py-4 bg-transparent text-white rounded-lg font-semibold text-lg hover:bg-white/10 transition-all border border-white/20 hover:border-white/40"
                data-testid="book-demo-btn"
              >
                Book Demo
              </a>
            </div>
            <p className="text-xs text-blue-200/50">Mutual Fund investments are subject to market risks. Read all scheme-related documents carefully.</p>
          </div>
        </div>
      </section>

      {/* Stats Banner — animated counter style */}
      <section className="bg-[#FDFBF7] py-16 relative overflow-hidden" data-testid="stats-section">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-50/50 via-transparent to-indigo-50/50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 hover:shadow-lg hover:scale-105 transition-all duration-300">
              <div className="text-4xl md:text-5xl font-extrabold text-amber-600 mb-1">₹2,800 Cr</div>
              <div className="text-sm text-gray-600 font-medium">Investments via Platform</div>
            </div>
            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 hover:shadow-lg hover:scale-105 transition-all duration-300">
              <div className="text-4xl md:text-5xl font-extrabold text-blue-700 mb-1">1,000+</div>
              <div className="text-sm text-gray-600 font-medium">Businesses Served</div>
            </div>
            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-100 hover:shadow-lg hover:scale-105 transition-all duration-300">
              <div className="text-4xl md:text-5xl font-extrabold text-emerald-600 mb-1">25 Yr+</div>
              <div className="text-sm text-gray-600 font-medium">Industry Experience</div>
            </div>
            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-violet-50 to-purple-50 border border-violet-100 hover:shadow-lg hover:scale-105 transition-all duration-300">
              <div className="text-4xl md:text-5xl font-extrabold text-indigo-600 mb-1">₹10 L Cr+</div>
              <div className="text-sm text-gray-600 font-medium">Book Managed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Current Account Monetisation */}
      <section className="py-20 bg-[rgb(202,251,229)]" data-testid="monetisation-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Monetise Your Current Account
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Idle current account balances earn nothing. Deploy that surplus into SEBI-regulated liquid and debt mutual funds — with the flexibility of T+1 access.
            </p>
          </div>

          <TreasuryCalculator />

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center mb-5">
                <TrendingUp className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Put Idle Cash to Work</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Current accounts sit idle. Deploying surplus into professionally managed mutual funds helps your treasury stay productive.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-5">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">T+1 Liquidity</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Liquid and debt funds offer quick access to your money, typically within one business day of redemption.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center mb-5">
                <Shield className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">SEBI-Regulated</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                All investments are executed through SEBI-registered AMCs via the BSE StAR MF platform.
              </p>
            </div>
          </div>

          <div className="text-center mt-10">
            <Link
              to="/treasury"
              className="inline-block px-8 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-lg font-bold hover:from-amber-600 hover:to-amber-700 transition-colors shadow-md"
            >
              Explore Treasury Management →
            </Link>
            <p className="text-xs text-gray-500 mt-5 max-w-2xl mx-auto">
              Mutual Fund investments are subject to market risks. Read all scheme-related documents carefully. There is no assurance or guarantee of returns.
            </p>
          </div>
        </div>
      </section>

      {/* Three Services */}
      <section className="py-20 bg-[#FDFBF7]" data-testid="services-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Investment Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive treasury management, private market access, and family office services
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Treasury */}
            <div className="group bg-white rounded-2xl p-8 hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-gray-100 shadow-lg">
              <div className="bg-gradient-to-br from-amber-500 to-amber-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-amber-500/20">
                <TrendingUp size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Treasury Management</h3>
              <p className="text-gray-600 mb-6">India's 1st platform for business idle cash optimization</p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center">
                  <CheckCircle size={20} className="text-emerald-500 mr-2" />
                  <span className="text-sm text-gray-700">Market-Linked Returns</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle size={20} className="text-emerald-500 mr-2" />
                  <span className="text-sm text-gray-700">T+1 Liquidity</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle size={20} className="text-emerald-500 mr-2" />
                  <span className="text-sm text-gray-700">No Lock-ins</span>
                </div>
              </div>
              <div className="text-3xl font-bold text-amber-600 mb-4">Min: ₹1 Cr</div>
              <Link
                to="/treasury"
                className="block text-center px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-lg font-bold hover:from-amber-600 hover:to-amber-700 transition-colors shadow-md"
              >
                Explore Treasury →
              </Link>
            </div>

            {/* Founders */}
            <div className="group bg-white rounded-2xl p-8 hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-gray-100 shadow-lg">
              <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-indigo-500/20">
                <Rocket size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Founders</h3>
              <p className="text-gray-600 mb-6">Access private markets with Founder-Led Vehicles</p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center">
                  <CheckCircle size={20} className="text-emerald-500 mr-2" />
                  <span className="text-sm text-gray-700">Pre-IPO Deals</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle size={20} className="text-emerald-500 mr-2" />
                  <span className="text-sm text-gray-700">Clean Cap Table</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle size={20} className="text-emerald-500 mr-2" />
                  <span className="text-sm text-gray-700">100+ Deals</span>
                </div>
              </div>
              <div className="text-3xl font-bold text-indigo-600 mb-4">Min: ₹1 Cr</div>
              <Link
                to="/founders"
                className="block text-center px-6 py-3 bg-gradient-to-r from-indigo-500 to-indigo-600 text-white rounded-lg font-bold hover:from-indigo-600 hover:to-indigo-700 transition-colors shadow-md"
              >
                Access Markets →
              </Link>
            </div>

            {/* MFO */}
            <div className="group bg-white rounded-2xl p-8 hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-gray-100 shadow-lg">
              <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-emerald-500/20">
                <Building2 size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Multi-Family Office</h3>
              <p className="text-gray-600 mb-6">Comprehensive solutions for UHNW families</p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center">
                  <CheckCircle size={20} className="text-emerald-500 mr-2" />
                  <span className="text-sm text-gray-700">8 Core Services</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle size={20} className="text-emerald-500 mr-2" />
                  <span className="text-sm text-gray-700">Tax Efficiency</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle size={20} className="text-emerald-500 mr-2" />
                  <span className="text-sm text-gray-700">Legacy Planning</span>
                </div>
              </div>
              <div className="text-3xl font-bold text-emerald-600 mb-4">Min: ₹25 Cr</div>
              <Link
                to="/family-office"
                className="block text-center px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg font-bold hover:from-emerald-600 hover:to-emerald-700 transition-colors shadow-md"
              >
                Explore Services →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators — Horizontal cards */}
      <section className="py-24 bg-[#F9F7F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 text-xs font-bold rounded-full uppercase tracking-wider mb-4">Trust & Compliance</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Why India's Elite Choose Finofiii</h2>
            <p className="text-xl text-gray-500">Regulated. Secure. Transparent.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="relative group p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-amber-200 transition-all duration-300 overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-50 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <Shield className="w-10 h-10 text-amber-600 mb-4" />
              <h3 className="font-bold text-gray-900 text-lg mb-2">SEBI Registered</h3>
              <p className="text-sm text-gray-500">Fully regulated investment advisor with clean compliance record</p>
            </div>
            <div className="relative group p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all duration-300 overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <Award className="w-10 h-10 text-indigo-600 mb-4" />
              <h3 className="font-bold text-gray-900 text-lg mb-2">AMFI Certified</h3>
              <p className="text-sm text-gray-500">ARN-176236 | BSE StAR MF execution platform for all transactions</p>
            </div>
            <div className="relative group p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-emerald-200 transition-all duration-300 overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <Zap className="w-10 h-10 text-emerald-600 mb-4" />
              <h3 className="font-bold text-gray-900 text-lg mb-2">T+1 Liquidity</h3>
              <p className="text-sm text-gray-500">Access your money next business day. Some funds offer instant redemption.</p>
            </div>
            <div className="relative group p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <Globe className="w-10 h-10 text-blue-600 mb-4" />
              <h3 className="font-bold text-gray-900 text-lg mb-2">Global Access</h3>
              <p className="text-sm text-gray-500">Invest globally via LRS & GIFT City routes with expert guidance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Serve — Interactive persona cards */}
      <section className="py-24 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full uppercase tracking-wider mb-4">Our Clients</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Built for India's Elite</h2>
            <p className="text-xl text-gray-500">From unicorn CFOs to UHNW families — we serve the top 1%</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="group relative bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-6 text-white overflow-hidden hover:scale-[1.03] transition-all duration-300 shadow-lg shadow-amber-500/20">
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/10 rounded-full"></div>
              <Users className="w-10 h-10 mb-4 opacity-90" />
              <h3 className="font-bold text-xl mb-1" style={{ color: '#ffffff' }}>Tech Founders</h3>
              <p className="text-white/80 text-sm">Startup & Unicorn CFOs managing runway capital</p>
              <div className="mt-4 text-xs bg-white/20 inline-block px-3 py-1 rounded-full">500+ founders</div>
            </div>
            <div className="group relative bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white overflow-hidden hover:scale-[1.03] transition-all duration-300 shadow-lg shadow-indigo-500/20">
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/10 rounded-full"></div>
              <Building2 className="w-10 h-10 mb-4 opacity-90" />
              <h3 className="font-bold text-xl mb-1" style={{ color: '#ffffff' }}>Family Offices</h3>
              <p className="text-white/80 text-sm">UHNW families preserving & growing capital across generations</p>
              <div className="mt-4 text-xs bg-white/20 inline-block px-3 py-1 rounded-full">₹25 Cr+ NW</div>
            </div>
            <div className="group relative bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 text-white overflow-hidden hover:scale-[1.03] transition-all duration-300 shadow-lg shadow-emerald-500/20">
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/10 rounded-full"></div>
              <TrendingUp className="w-10 h-10 mb-4 opacity-90" />
              <h3 className="font-bold text-xl mb-1" style={{ color: '#ffffff' }}>HNI Investors</h3>
              <p className="text-white/80 text-sm">Angels, VCs & serial investors maximizing idle capital</p>
              <div className="mt-4 text-xs bg-white/20 inline-block px-3 py-1 rounded-full">₹1 Cr+ tickets</div>
            </div>
            <div className="group relative bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl p-6 text-white overflow-hidden hover:scale-[1.03] transition-all duration-300 shadow-lg shadow-blue-500/20">
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/10 rounded-full"></div>
              <Briefcase className="w-10 h-10 mb-4 opacity-90" />
              <h3 className="font-bold text-xl mb-1" style={{ color: '#ffffff' }}>Corporates</h3>
              <p className="text-white/80 text-sm">MSMEs & enterprises optimizing treasury operations</p>
              <div className="mt-4 text-xs bg-white/20 inline-block px-3 py-1 rounded-full">1,000+ companies</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works — Interactive Timeline */}
      <section className="py-24 bg-[rgb(202,251,229)] relative overflow-hidden">
        <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-gray-200 to-transparent hidden md:block"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="inline-block px-4 py-1.5 bg-amber-100 text-amber-700 text-xs font-bold rounded-full uppercase tracking-wider mb-4">Simple Process</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">How Finofiii Works</h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">Start earning in 3 simple steps. No paperwork headaches.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="relative group">
              <div className="bg-gradient-to-br from-amber-500 to-orange-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold shadow-xl shadow-amber-500/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                1
              </div>
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-md group-hover:shadow-xl group-hover:-translate-y-1 transition-all duration-300">
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Pick Your Strategy</h3>
                <p className="text-gray-600 text-center">
                  Choose from AI-recommended portfolios based on your risk appetite, cash runway, and business goals.
                </p>
              </div>
            </div>
            <div className="relative group">
              <div className="bg-gradient-to-br from-indigo-500 to-blue-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold shadow-xl shadow-indigo-500/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                2
              </div>
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-md group-hover:shadow-xl group-hover:-translate-y-1 transition-all duration-300">
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Automate & Invest</h3>
                <p className="text-gray-600 text-center">
                  Set auto-sweep rules. Idle cash moves into mutual fund instruments automatically — zero manual intervention.
                </p>
              </div>
            </div>
            <div className="relative group">
              <div className="bg-gradient-to-br from-emerald-500 to-teal-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold shadow-xl shadow-emerald-500/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                3
              </div>
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-md group-hover:shadow-xl group-hover:-translate-y-1 transition-all duration-300">
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Track & Withdraw</h3>
                <p className="text-gray-600 text-center">
                  Real-time dashboard with instant insights. Withdraw anytime with T+1 liquidity — your money, your control.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Insights — Magazine layout */}
      <section className="py-24 bg-[#F9F7F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-violet-100 text-violet-700 text-xs font-bold rounded-full uppercase tracking-wider mb-4">Insights</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Market Intelligence</h2>
            <p className="text-xl text-gray-500">Fresh perspectives on capital, markets & treasury</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="h-2 bg-gradient-to-r from-amber-400 to-orange-500"></div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded">MARKETS</span>
                  <span className="text-xs text-gray-400">2 hours ago</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors">
                  Indian Markets Hit New Highs: Nifty Crosses 25,000
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Strong corporate earnings and FII inflows drive benchmark indices to record levels as mid-cap momentum continues...
                </p>
              </div>
            </div>
            <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="h-2 bg-gradient-to-r from-indigo-400 to-blue-500"></div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">TREASURY</span>
                  <span className="text-xs text-gray-400">5 hours ago</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                  Why Liquid Funds Beat Bank FDs in 2025
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Tax treatment, liquidity, and flexibility on withdrawal — understanding the fundamentals of liquid funds...
                </p>
              </div>
            </div>
            <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="h-2 bg-gradient-to-r from-emerald-400 to-teal-500"></div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">CAPITAL</span>
                  <span className="text-xs text-gray-400">1 day ago</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">
                  Tax-Efficient Strategies for HNI Investors
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  From the tax treatment of debt funds to international diversification — what HNI investors should know about tax planning...
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ — Clean accordion style */}
      <section className="py-24 bg-[#FDFBF7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-gray-100 text-gray-700 text-xs font-bold rounded-full uppercase tracking-wider mb-4">FAQ</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Common Questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((item, i) => (
              <details key={i} className="group bg-gray-50 rounded-xl border border-gray-100 hover:border-amber-200 transition-colors">
                <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-amber-700 transition-colors">{item.q}</h3>
                  <span className="text-2xl text-gray-400 group-open:rotate-45 transition-transform duration-200">+</span>
                </summary>
                <div className="px-5 pb-5 text-gray-600 leading-relaxed">{item.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full filter blur-[100px]"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full filter blur-[100px]"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight" style={{ color: '#ffffff' }}>Ready to Earn More?</h2>
          <p className="text-xl md:text-2xl mb-10 text-blue-100/70 max-w-2xl mx-auto">
            Join 1,000+ businesses that stopped letting idle cash sit unproductive.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://platform.finofii.com/app/#/login"
              className="inline-block px-12 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl font-bold text-lg hover:from-amber-600 hover:to-amber-700 transition-all shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50 transform hover:scale-[1.02]"
            >
              Start Earning Today →
            </a>
            <a
              href="https://wa.me/919311361888"
              className="inline-block px-12 py-4 bg-white/10 backdrop-blur text-white rounded-xl font-bold text-lg border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all"
            >
              Talk to Expert
            </a>
          </div>
        </div>
      </section>

      {/* Semantic footer strip — internal links, contact & freshness signal */}
      <aside className="bg-[#FDFBF7] border-t border-gray-100 py-10" aria-label="Quick links and company information">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Explore Finofiii" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-medium text-gray-600 mb-6">
            <Link to="/treasury" className="hover:text-amber-600 transition-colors">Treasury Management</Link>
            <Link to="/founders" className="hover:text-amber-600 transition-colors">Founders</Link>
            <Link to="/family-office" className="hover:text-amber-600 transition-colors">Family Office</Link>
            <Link to="/capital" className="hover:text-amber-600 transition-colors">Capital</Link>
            <Link to="/blog" className="hover:text-amber-600 transition-colors">Blog</Link>
            <Link to="/about" className="hover:text-amber-600 transition-colors">About Us</Link>
            <a href="#contact" className="hover:text-amber-600 transition-colors">Contact</a>
          </nav>
          <address className="not-italic text-center text-xs text-gray-500 leading-relaxed">
            <strong className="text-gray-700">Finofiii Fintech Private Limited</strong> · AMFI Registered Mutual Fund Distributor · ARN-176236<br />
            Unit No-806, Tower 1, Assotech Business Cresterra, Sector 135, Noida, Uttar Pradesh 201301, India ·{" "}
            <a href="mailto:care@finofii.com" className="hover:text-amber-600">care@finofii.com</a> ·{" "}
            <a href="tel:+919311361888" className="hover:text-amber-600">+91 93113 61888</a>
          </address>
          <p className="text-center text-[11px] text-gray-400 mt-4">
            Last updated <time dateTime={PAGE_MODIFIED}>{new Date(PAGE_MODIFIED).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</time>
          </p>
        </div>
      </aside>
    </div>
  );
};

export default HomePage;