import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useSearchParams } from 'react-router-dom';
import { 
  Check, 
  ShieldCheck, 
  Clock, 
  Laptop, 
  ChevronRight, 
  CreditCard,
  ArrowRight,
  Info,
  TrendingUp,
  Briefcase,
  Target,
  Zap,
  Menu,
  X,
  Plus,
  Minus,
  HelpCircle
} from 'lucide-react';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import { cn } from './lib/utils';
import { 
  VBV_MODULES, 
  BUNDLE_PRICE, 
  FULL_PRICE, 
  BUNDLE_AVAILABILITY,
  BUND_SALARY_DATA, 
  VBV_MEDIAN_SALARY, 
  VBV_TOP_SALARY,
  type Module, 
  type BookingData 
} from './constants';

import ModuleDetails from './pages/ModuleDetails';
import { Impressum, Datenschutz, AGB } from './pages/Legal';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_placeholder');

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-brand-primary/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold tracking-tight text-brand-primary">Kathiago</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-10 text-sm font-semibold text-brand-primary/70">
          {isHome ? (
            <>
              <a href="#rechner" className="hover:text-brand-primary transition-colors">Gehalts-Check</a>
              <a href="#module" className="hover:text-brand-primary transition-colors">Module</a>
              <a href="#vorteile" className="hover:text-brand-primary transition-colors">Vorteile</a>
            </>
          ) : (
            <>
              <Link to="/" className="hover:text-brand-primary transition-colors">Startseite</Link>
              <Link to="/module-details" className="hover:text-brand-primary transition-colors">Programm-Details</Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-4">
          <Link 
            to={isHome ? "#module" : "/#module"}
            className="hidden sm:block bg-brand-primary text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-brand-secondary hover:shadow-xl hover:shadow-brand-primary/20 transition-all active:scale-95"
          >
            Onlinekurs starten
          </Link>
          <button 
            className="md:hidden p-2 text-brand-primary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-brand-primary/5 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6 text-lg font-bold text-brand-primary">
              {isHome ? (
                <>
                  <a href="#rechner" onClick={() => setIsOpen(false)}>Gehalts-Check</a>
                  <a href="#module" onClick={() => setIsOpen(false)}>Module</a>
                  <a href="#vorteile" onClick={() => setIsOpen(false)}>Vorteile</a>
                </>
              ) : (
                <Link to="/" onClick={() => setIsOpen(false)}>Startseite</Link>
              )}
              <Link to="/module-details" onClick={() => setIsOpen(false)}>Programm-Details</Link>
              <Link 
                to="/#module" 
                onClick={() => setIsOpen(false)}
                className="bg-brand-primary text-white px-6 py-4 rounded-2xl text-center"
              >
                Onlinekurs starten
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative pt-48 pb-32 px-6 overflow-hidden">
    {/* Background Accents */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-10 pointer-events-none">
      <div className="absolute top-20 left-10 w-96 h-96 bg-brand-primary rounded-full blur-[120px]" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand-secondary rounded-full blur-[120px]" />
    </div>

    <div className="max-w-5xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/5 text-brand-primary text-xs font-bold uppercase tracking-widest mb-8 border border-brand-primary/10">
          <Zap className="w-3 h-3 text-brand-accent" /> VBV-Prüfungsvorbereitung seit 2020
        </div>
        <h1 className="text-5xl md:text-8xl font-serif font-bold leading-[1.05] mb-10 text-brand-primary tracking-tight">
          VBV Prüfung im <span className="text-brand-secondary italic">Selbststudium</span>: Deine Online-Vorbereitung
        </h1>
        <p className="text-xl md:text-2xl text-brand-primary/70 mb-12 max-w-3xl mx-auto leading-relaxed font-medium">
          Werde zertifizierte/r Versicherungsvermittler/in VBV. Flexibel lernen, sofort starten und Karrierechancen für Quereinsteiger in der Schweiz sichern.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
          <a 
            href="#rechner" 
            className="w-full sm:w-auto bg-brand-primary text-white px-10 py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-brand-secondary hover:shadow-2xl hover:shadow-brand-primary/30 transition-all active:scale-95 group"
          >
            Jetzt VBV Vorbereitung starten <TrendingUp className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="#module" 
            className="w-full sm:w-auto bg-white text-brand-primary border-2 border-brand-primary/10 px-10 py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-brand-primary/5 transition-all"
          >
            Onlinekurs starten
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto pt-12 border-t border-brand-primary/5">
          {[
            { label: "Erfolgsquote", value: "79%", icon: <Target className="w-5 h-5" /> },
            { label: "Lernzeit", value: "Flexibel", icon: <Clock className="w-5 h-5" /> },
            { label: "Zertifikat", value: "VBV", icon: <ShieldCheck className="w-5 h-5" /> },
            { label: "Einstieg", value: "Sofort", icon: <Zap className="w-5 h-5" /> },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="flex items-center justify-center gap-2 text-brand-primary/40 mb-1">
                {stat.icon} <span className="text-[10px] font-bold uppercase tracking-widest">{stat.label}</span>
              </div>
              <div className="text-2xl font-bold text-brand-primary">{stat.value}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

const SalaryCalculator = () => {
  const [selectedProfession, setSelectedProfession] = useState(BUND_SALARY_DATA[0]);
  
  const diff = VBV_MEDIAN_SALARY - selectedProfession.median;
  const yearlyDiff = diff * 12;

  return (
    <section id="rechner" className="py-32 px-6 bg-brand-primary text-white relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-secondary/20 rounded-full translate-y-1/2 -translate-x-1/4 blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-brand-accent text-xs font-bold uppercase tracking-widest mb-8 border border-white/10">
              <TrendingUp className="w-3 h-3" /> Einkommens-Check Schweiz
            </div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold leading-tight mb-8">
              VBV Gehalt Schweiz: Dein <span className="text-brand-accent italic">Einkommens-Check</span>
            </h2>
            <p className="text-xl text-white/70 mb-10 leading-relaxed">
              Vergleiche dein aktuelles Gehalt mit dem Einkommen eines zertifizierten Versicherungsvermittlers VBV. Starte deine VBV Ausbildung Schweiz für bessere Karrierechancen.
            </p>
            
            <div className="space-y-6">
              {[
                "Höheres Basissalär durch Fachzertifikat",
                "Attraktive Provisionsmodelle & Boni",
                "Krisensichere Branche mit Aufstiegschancen",
                "Anerkanntes Diplom in der ganzen Schweiz"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-brand-accent/20 flex items-center justify-center text-brand-accent">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-white/90">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-[40px] p-10 text-brand-primary shadow-2xl shadow-black/20">
            <div className="mb-10">
              <label className="block text-xs font-bold uppercase tracking-widest text-brand-primary/40 mb-4">Wähle deinen aktuellen Beruf</label>
              <select 
                value={selectedProfession.profession}
                onChange={(e) => {
                  const prof = BUND_SALARY_DATA.find(p => p.profession === e.target.value);
                  if (prof) setSelectedProfession(prof);
                }}
                className="w-full p-5 bg-brand-bg rounded-2xl border-2 border-brand-primary/5 focus:border-brand-primary/20 outline-none font-bold text-lg appearance-none cursor-pointer"
              >
                {BUND_SALARY_DATA.map(p => (
                  <option key={p.profession} value={p.profession}>{p.profession}</option>
                ))}
              </select>
            </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-10">
                <div className="p-5 sm:p-8 bg-brand-bg rounded-3xl border border-brand-primary/5 min-h-[160px] flex flex-col justify-center">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-brand-primary/40 mb-2">Aktueller Median</div>
                  <div className="text-xl sm:text-3xl font-bold flex items-baseline gap-1 flex-wrap">
                    <span>CHF {selectedProfession.median.toLocaleString()}</span>
                    <span className="text-xs sm:text-sm font-normal opacity-40">/Mt.</span>
                  </div>
                </div>
                <div className="p-5 sm:p-8 bg-brand-primary text-white rounded-3xl shadow-xl shadow-brand-primary/20 min-h-[160px] flex flex-col justify-center">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2">VBV Potenzial</div>
                  <div className="text-xl sm:text-3xl font-bold text-brand-accent flex items-baseline gap-1 flex-wrap">
                    <span>CHF {VBV_MEDIAN_SALARY.toLocaleString()}</span>
                    <span className="text-xs sm:text-sm font-normal opacity-40">/Mt.</span>
                  </div>
                </div>
              </div>

            <div className="p-8 bg-emerald-50 rounded-[32px] border border-emerald-100 text-center">
              <div className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-2">Dein Mehrverdienst-Potenzial</div>
              <div className="text-5xl font-bold text-emerald-700 mb-2 tracking-tighter">
                + CHF {yearlyDiff.toLocaleString()}
              </div>
              <div className="text-sm text-emerald-600/70 font-medium">Zusätzlich pro Jahr mit VBV-Zertifikat</div>
            </div>

            <div className="mt-8 text-center">
              <p className="text-xs text-brand-primary/40 mb-6 italic">* Basierend auf Median-Löhnen (BFS) & Branchenwerten.</p>
              <a 
                href="#module" 
                className="inline-flex items-center gap-2 bg-brand-primary text-white px-8 py-4 rounded-2xl font-bold hover:bg-brand-secondary transition-all active:scale-95"
              >
                Jetzt zur VBV Prüfung vorbereiten <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const PaymentForm = ({ 
  amount, 
  bookingData, 
  onSuccess, 
  onCancel,
  promoCodeId
}: { 
  amount: number; 
  bookingData: BookingData;
  onSuccess: (paymentIntentId: string) => void;
  onCancel: () => void;
  promoCodeId?: string;
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    setIsProcessing(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/create-payment-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          amount,
          promoCodeId,
          metadata: {
            customerName: `${bookingData.firstName} ${bookingData.lastName}`,
            customerEmail: bookingData.email,
            modules: bookingData.selectedModuleIds.join(','),
            promoCodeId: promoCodeId || 'none'
          }
        }),
      });

      const { clientSecret, error: backendError } = await response.json();

      if (backendError) {
        setErrorMessage(backendError);
        setIsProcessing(false);
        return;
      }

      const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement) as any,
          billing_details: {
            name: `${bookingData.firstName} ${bookingData.lastName}`,
            email: bookingData.email,
          },
        },
      });

      if (stripeError) {
        setErrorMessage(stripeError.message || 'Zahlung fehlgeschlagen');
      } else if (paymentIntent.status === 'succeeded') {
        onSuccess(paymentIntent.id);
      }
    } catch (err) {
      setErrorMessage('Ein unerwarteter Fehler ist aufgetreten.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="p-4 bg-white border border-black/10 rounded-xl">
        <CardElement options={{
          style: {
            base: {
              fontSize: '16px',
              color: '#1a1a1a',
              '::placeholder': { color: '#aab7c4' },
            },
            invalid: { color: '#dc2626' },
          },
        }} />
      </div>
      
      {errorMessage && (
        <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg border border-red-100">
          {errorMessage}
        </div>
      )}

      <div className="flex flex-col gap-3">
        <button
          type="submit"
          disabled={!stripe || isProcessing}
          className="w-full bg-brand-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-50 hover:bg-opacity-90 transition-all"
        >
          {isProcessing ? 'Verarbeitung...' : `Jetzt CHF ${amount.toFixed(2)} bezahlen`}
        </button>
        <button
          type="button"
          onClick={onCancel}
          disabled={isProcessing}
          className="w-full py-2 text-sm text-brand-primary/50 hover:text-brand-primary transition-colors"
        >
          Abbrechen und Daten ändern
        </button>
      </div>
      
      <p className="text-[10px] text-center text-brand-primary/40">
        Sichere Zahlung via Stripe. Deine Daten werden verschlüsselt übertragen.
      </p>
    </form>
  );
};

const Confirmation = ({ 
  bookingData, 
  totalPrice 
}: { 
  bookingData: BookingData; 
  totalPrice: number 
}) => {
  const selectedModules = VBV_MODULES.filter(m => bookingData.selectedModuleIds.includes(m.id));

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-2xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-2xl shadow-black/5 border border-black/5 text-center"
    >
      <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8">
        <Check className="w-10 h-10" />
      </div>
      <h2 className="text-3xl font-serif font-bold mb-4">Vielen Dank für deine Buchung!</h2>
      <p className="text-brand-primary/60 mb-10">
        Deine Zahlung war erfolgreich. Wir haben dir eine Bestätigung an <strong>{bookingData.email}</strong> gesendet.
      </p>

      <div className="bg-brand-bg rounded-2xl p-6 text-left mb-8">
        <h3 className="text-sm font-bold uppercase tracking-wider text-brand-primary/40 mb-4">Buchungsübersicht</h3>
        <div className="space-y-3 mb-6">
          {selectedModules.map(m => (
            <div key={m.id} className="flex justify-between text-sm">
              <span>{m.name}</span>
              <span className="font-medium">CHF {m.price.toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="pt-4 border-t border-black/5 flex justify-between items-center">
          <span className="font-bold">Gesamtbetrag</span>
          <span className="text-xl font-bold">CHF {totalPrice.toFixed(2)}</span>
        </div>
      </div>

      <p className="text-sm text-brand-primary/50">
        Du erhältst in Kürze alle weiteren Informationen zum Start deiner VBV-Vorbereitung.
      </p>
    </motion.div>
  );
};

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    } else {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [pathname, hash]);

  return null;
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "Was genau ist die VBV-Prüfung?",
      a: "Die VBV-Prüfung ist die offizielle Zertifizierung für Versicherungsvermittler in der Schweiz. Sie ist gesetzlich anerkannt und oft Voraussetzung, um in der Versicherungsbranche professionell beraten zu dürfen."
    },
    {
      q: "Ist der Kurs wirklich für Quereinsteiger ohne Vorwissen geeignet?",
      a: "Absolut! Unser Programm ist speziell darauf ausgelegt, komplexe Versicherungsthemen einfach und verständlich zu erklären. Wir starten bei den Grundlagen und führen dich Schritt für Schritt zum Prüfungserfolg."
    },
    {
      q: "Wie lange habe ich Zugriff auf die Online-Lernmaterialien?",
      a: "Bei der Buchung einzelner Module hast du 6 Monate Zugriff. Wenn du dich für das VBV-Komplettpaket entscheidest, profitierst du von einer erweiterten Zugriffsdauer von 12 Monaten."
    },
    {
      q: "Kann ich die Module auch einzeln buchen oder muss ich das Paket nehmen?",
      a: "Du hast die volle Freiheit. Du kannst jedes Modul einzeln buchen, wenn du nur gezielte Themen vertiefen möchtest. Das Komplettpaket bietet dir jedoch den besten Preisvorteil für die gesamte Vorbereitung."
    },
    {
      q: "Wie läuft die Bezahlung und der Start ab?",
      a: "Nachdem du deine Module gewählt und bezahlt hast (via Kreditkarte oder Twint), erhältst du sofort eine Bestätigung per E-Mail. Dein Zugang wird umgehend freigeschaltet, sodass du noch heute mit dem Lernen beginnen kannst."
    }
  ];

  return (
    <div className="mt-32">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/5 text-brand-primary text-xs font-bold uppercase tracking-widest mb-6 border border-brand-primary/10">
          <HelpCircle className="w-3 h-3" /> Häufige Fragen
        </div>
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-primary">FAQ – Alles, was du wissen musst</h2>
      </div>

      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, i) => (
          <div 
            key={i} 
            className={cn(
              "border rounded-3xl transition-all duration-300 overflow-hidden",
              openIndex === i ? "border-brand-primary bg-brand-bg/30" : "border-brand-primary/5 bg-white hover:border-brand-primary/20"
            )}
          >
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full p-6 md:p-8 flex items-center justify-between text-left"
            >
              <span className="text-lg font-bold text-brand-primary pr-8">{faq.q}</span>
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center transition-colors shrink-0",
                openIndex === i ? "bg-brand-primary text-white" : "bg-brand-primary/5 text-brand-primary"
              )}>
                {openIndex === i ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </div>
            </button>
            
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="px-6 md:px-8 pb-8 text-brand-primary/60 leading-relaxed">
                    {faq.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};

const MainLanding = ({ 
  selectedIds, 
  setSelectedIds, 
  step, 
  setStep, 
  bookingData, 
  setBookingData,
  totalPrice,
  isBundle,
  bundleDiscount,
  discountPercent,
  toggleModule,
  handleBookingSubmit,
  handlePaymentSuccess,
  discountCode,
  setDiscountCode,
  appliedDiscount,
  handleApplyDiscount,
  isCheckingDiscount,
  discountError
}: any) => {
  if (step === 'success') {
    return (
      <div className="min-h-screen bg-brand-bg py-20 px-6">
        <Confirmation bookingData={bookingData} totalPrice={totalPrice} />
      </div>
    );
  }

  return (
    <>
      <Hero />
      <SalaryCalculator />

      <section id="module" className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/5 text-brand-primary text-xs font-bold uppercase tracking-widest mb-6 border border-brand-primary/10">
              <Briefcase className="w-3 h-3" /> Modulare Vorbereitung
            </div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-brand-primary">VBV Prüfungsvorbereitung: Dein VBV Kurs online</h2>
            <p className="text-xl text-brand-primary/60 max-w-2xl mx-auto mb-8">
              Stelle dir deine VBV Vorbereitung individuell zusammen oder profitiere vom attraktiven Komplettpaket für den Quereinstieg.
            </p>
            <Link 
              to="/module-details" 
              className="inline-flex items-center gap-2 text-brand-primary font-bold hover:text-brand-secondary transition-colors group"
            >
              Mehr Details zum Programm <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            
            {/* Left: Module Selection */}
            <div className="space-y-10">
              <div className="grid sm:grid-cols-2 gap-6">
                {VBV_MODULES.map((module) => {
                  const isSelected = selectedIds.includes(module.id);
                  return (
                    <button
                      key={module.id}
                      onClick={() => toggleModule(module.id)}
                      className={cn(
                        "relative p-8 rounded-[32px] border-2 text-left transition-all duration-500 group overflow-hidden",
                        isSelected 
                          ? "border-brand-primary bg-brand-primary/5 shadow-2xl shadow-brand-primary/10" 
                          : "border-brand-primary/5 hover:border-brand-primary/20 bg-white hover:shadow-xl hover:shadow-black/5"
                      )}
                    >
                      {/* Selection Indicator */}
                      <div className={cn(
                        "absolute top-0 right-0 w-12 h-12 flex items-center justify-center rounded-bl-3xl transition-colors",
                        isSelected ? "bg-brand-primary text-white" : "bg-brand-primary/5 text-brand-primary/20"
                      )}>
                        <Check className={cn("w-6 h-6 transition-transform duration-500", isSelected ? "scale-100" : "scale-0")} />
                      </div>

                      <div className="mb-6">
                        <span className="text-2xl font-bold text-brand-primary tracking-tight">CHF {module.price}</span>
                      </div>
                      <h3 className="text-xl font-bold mb-2 text-brand-primary">{module.name}</h3>
                      <p className="text-sm text-brand-primary/40 font-medium">Offizielles VBV-Modul • {module.availability} Zugriff</p>
                      
                      {/* Hover Accent */}
                      <div className="absolute bottom-0 left-0 w-full h-1 bg-brand-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                    </button>
                  );
                })}
              </div>

              <div className="p-10 rounded-[40px] bg-brand-primary text-white relative overflow-hidden shadow-2xl shadow-brand-primary/20">
                <div className="relative z-10">
                  <div className="flex items-center gap-2 text-brand-accent font-bold text-xs uppercase tracking-widest mb-4">
                    <ShieldCheck className="w-5 h-5" /> Exklusives Bundle
                  </div>
                  <h3 className="text-3xl font-bold mb-4">Das VBV-Komplettpaket: Für Quereinsteiger geeignet</h3>
                  <p className="text-lg text-white/70 mb-8 leading-relaxed">
                    Die komplette Vorbereitung für deinen Erfolg. Alle 4 Module zum unschlagbaren Vorteilspreis. <span className="text-brand-accent font-bold">• {BUNDLE_AVAILABILITY} Zugriff</span>
                  </p>
                  <button 
                    onClick={() => setSelectedIds(VBV_MODULES.map(m => m.id))}
                    className="inline-flex items-center gap-2 bg-brand-accent text-brand-primary px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-all active:scale-95"
                  >
                    Jetzt VBV Komplettpaket buchen <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
                {/* Decorative Icon */}
                <div className="absolute -bottom-10 -right-10 p-8 opacity-10 rotate-12">
                  <ShieldCheck className="w-64 h-64" />
                </div>
              </div>
            </div>

            {/* Right: Summary & Form */}
            <div className="sticky top-32">
              <div className="bg-white rounded-[40px] p-10 border border-brand-primary/5 shadow-2xl shadow-black/5">
                <div className="flex items-center justify-between mb-10">
                  <h3 className="text-2xl font-bold text-brand-primary">Deine Buchung</h3>
                  <div className="px-3 py-1 bg-brand-primary/5 rounded-full text-[10px] font-bold uppercase tracking-widest text-brand-primary/40">
                    Schritt {step === 'selection' ? '1' : step === 'booking' ? '2' : '3'} von 3
                  </div>
                </div>
                
                <div className="space-y-5 mb-10">
                  {selectedIds.length === 0 ? (
                    <div className="py-16 text-center border-2 border-dashed border-brand-primary/10 rounded-[32px] bg-brand-bg/50">
                      <p className="text-sm text-brand-primary/40 font-medium">Wähle mindestens ein Modul aus</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {selectedIds.map(id => {
                        const m = VBV_MODULES.find(mod => mod.id === id);
                        return (
                          <div key={id} className="flex justify-between items-center group">
                            <span className="flex items-center gap-3 text-brand-primary font-medium">
                              <div className="w-2 h-2 rounded-full bg-brand-accent group-hover:scale-125 transition-transform" />
                              {m?.name}
                            </span>
                            <span className="font-bold text-brand-primary">CHF {m?.price.toFixed(2)}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {selectedIds.length > 0 && (
                  <div className="pt-8 border-t border-brand-primary/5 space-y-6">
                    {isBundle && (
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm text-brand-primary/40 font-medium">
                          <span>Regulärer Preis</span>
                          <span className="line-through">CHF {FULL_PRICE.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm text-emerald-600 font-bold bg-emerald-50 px-4 py-3 rounded-2xl border border-emerald-100">
                          <span className="flex items-center gap-2"><Zap className="w-4 h-4" /> Paket-Rabatt ({discountPercent}%)</span>
                          <span>- CHF {bundleDiscount.toFixed(2)}</span>
                        </div>
                      </div>
                    )}

                    {appliedDiscount && (
                      <div className="flex justify-between text-sm text-brand-accent font-bold bg-brand-primary px-4 py-3 rounded-2xl">
                        <span className="flex items-center gap-2">Rabattcode: {appliedDiscount.name}</span>
                        <span>
                          {appliedDiscount.percentOff ? `-${appliedDiscount.percentOff}%` : `- CHF ${appliedDiscount.amountOff?.toFixed(2)}`}
                        </span>
                      </div>
                    )}
                    
                    <div className="flex justify-between items-end">
                      <span className="text-sm font-bold text-brand-primary/40 uppercase tracking-widest">Gesamtbetrag</span>
                      <span className="text-5xl font-bold tracking-tighter text-brand-primary">CHF {totalPrice.toFixed(2)}</span>
                    </div>

                    <AnimatePresence mode="wait">
                      {step === 'selection' ? (
                        <motion.button
                          key="btn-start"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          onClick={() => setStep('booking')}
                          className="w-full bg-brand-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all"
                        >
                          Weiter zur Buchung <ChevronRight className="w-5 h-5" />
                        </motion.button>
                      ) : step === 'booking' ? (
                        <motion.div
                          key="form-booking"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                        >
                          <form onSubmit={handleBookingSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase tracking-wider text-brand-primary/40">Vorname</label>
                                <input 
                                  required
                                  type="text" 
                                  value={bookingData.firstName}
                                  onChange={e => setBookingData((prev: any) => ({ ...prev, firstName: e.target.value }))}
                                  className="w-full px-4 py-3 bg-white border border-black/10 rounded-xl focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all"
                                  placeholder="Max"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase tracking-wider text-brand-primary/40">Nachname</label>
                                <input 
                                  required
                                  type="text" 
                                  value={bookingData.lastName}
                                  onChange={e => setBookingData((prev: any) => ({ ...prev, lastName: e.target.value }))}
                                  className="w-full px-4 py-3 bg-white border border-black/10 rounded-xl focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all"
                                  placeholder="Mustermann"
                                />
                              </div>
                            </div>
                            <div className="space-y-1">
                              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-primary/40">E-Mail Adresse</label>
                              <input 
                                required
                                type="email" 
                                value={bookingData.email}
                                onChange={e => setBookingData((prev: any) => ({ ...prev, email: e.target.value }))}
                                className="w-full px-4 py-3 bg-white border border-black/10 rounded-xl focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all"
                                placeholder="max.mustermann@mail.ch"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-primary/40">Handynummer</label>
                              <input 
                                required
                                type="tel" 
                                value={bookingData.phone}
                                onChange={e => setBookingData((prev: any) => ({ ...prev, phone: e.target.value }))}
                                className="w-full px-4 py-3 bg-white border border-black/10 rounded-xl focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all"
                                placeholder="+41 79 123 45 67"
                              />
                            </div>

                            {/* Discount Code Section */}
                            <div className="pt-4 space-y-2">
                              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-primary/40">Rabattcode (Optional)</label>
                              <div className="flex gap-2">
                                <input 
                                  type="text" 
                                  value={discountCode}
                                  onChange={e => setDiscountCode(e.target.value)}
                                  className="flex-1 px-4 py-3 bg-white border border-black/10 rounded-xl focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all"
                                  placeholder="Code eingeben"
                                />
                                <button
                                  type="button"
                                  onClick={handleApplyDiscount}
                                  disabled={!discountCode || isCheckingDiscount}
                                  className="px-6 py-3 bg-brand-primary/5 text-brand-primary rounded-xl font-bold hover:bg-brand-primary/10 transition-all disabled:opacity-50"
                                >
                                  {isCheckingDiscount ? '...' : 'Anwenden'}
                                </button>
                              </div>
                              {discountError && <p className="text-xs text-red-500 font-medium">{discountError}</p>}
                              {appliedDiscount && <p className="text-xs text-emerald-600 font-bold">✓ Rabatt "{appliedDiscount.name}" angewendet!</p>}
                            </div>

                            <button
                              type="submit"
                              className="w-full bg-brand-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all"
                            >
                              Weiter zur Zahlung <CreditCard className="w-5 h-5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setStep('selection')}
                              className="w-full py-2 text-sm text-brand-primary/50 hover:text-brand-primary transition-colors"
                            >
                              Zurück zur Auswahl
                            </button>
                          </form>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="payment-stripe"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                        >
                          {totalPrice === 0 ? (
                            <div className="space-y-6">
                              <div className="p-6 bg-emerald-50 border border-emerald-100 rounded-2xl text-center">
                                <p className="text-emerald-800 font-medium mb-2">100% Rabatt angewendet!</p>
                                <p className="text-sm text-emerald-600">Deine Buchung ist kostenlos.</p>
                              </div>
                              <button
                                onClick={() => handlePaymentSuccess('free_booking')}
                                className="w-full bg-brand-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all"
                              >
                                Jetzt kostenlos buchen <Check className="w-5 h-5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setStep('booking')}
                                className="w-full py-2 text-sm text-brand-primary/50 hover:text-brand-primary transition-colors"
                              >
                                Zurück und Daten ändern
                              </button>
                            </div>
                          ) : (
                            <Elements stripe={stripePromise}>
                              <PaymentForm 
                                amount={totalPrice} 
                                bookingData={bookingData}
                                promoCodeId={appliedDiscount?.id}
                                onSuccess={handlePaymentSuccess}
                                onCancel={() => setStep('booking')}
                              />
                            </Elements>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-start gap-3 p-4 bg-blue-50 rounded-2xl border border-blue-100">
                <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <p className="text-xs text-blue-800 leading-relaxed">
                  Nach erfolgreicher Buchung erhältst du sofortigen Zugriff auf deine Lernmaterialien. Starte noch heute mit deiner VBV-Vorbereitung.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="vorteile" className="py-32 px-6 bg-brand-bg relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/5 text-brand-primary text-xs font-bold uppercase tracking-widest mb-6 border border-brand-primary/10">
              <ShieldCheck className="w-3 h-3" /> Deine Vorteile
            </div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-brand-primary">Deine VBV Ausbildung Schweiz: Flexibel & digital</h2>
            <p className="text-xl text-brand-primary/60 max-w-2xl mx-auto">
              Wir haben die VBV Prüfungsvorbereitung für die Bedürfnisse von Quereinsteigern optimiert – flexibel lernen, sofort starten und erfolgreich abschliessen.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { 
                title: "Flexibel lernen", 
                desc: "Lerne wann und wo du willst. Unser Selbststudium-Konzept passt sich deinem Leben an, nicht umgekehrt.",
                icon: <Clock className="w-8 h-8" />
              },
              { 
                title: "Sofort starten", 
                desc: "Keine Wartezeiten. Nach der Buchung erhältst du sofortigen Zugriff auf deinen VBV Kurs online.",
                icon: <Zap className="w-8 h-8" />
              },
              { 
                title: "Bessere Karrierechancen", 
                desc: "Das VBV-Zertifikat ist dein Türöffner für den Quereinstieg und ein höheres VBV Gehalt in der Schweiz.",
                icon: <TrendingUp className="w-8 h-8" />
              }
            ].map((v, i) => (
              <div key={i} className="bg-white p-10 rounded-[40px] border border-brand-primary/5 shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-brand-primary/10 transition-all group">
                <div className="w-16 h-16 bg-brand-primary text-white rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  {v.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-brand-primary">{v.title}</h3>
                <p className="text-brand-primary/60 text-base leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <FAQ />
      </section>
    </>
  );
};

export default function App() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [step, setStep] = useState<'selection' | 'booking' | 'payment' | 'success'>('selection');
  const [bookingData, setBookingData] = useState<BookingData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    selectedModuleIds: [],
  });

  // Discount States
  const [discountCode, setDiscountCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<any>(null);
  const [isCheckingDiscount, setIsCheckingDiscount] = useState(false);
  const [discountError, setDiscountError] = useState<string | null>(null);

  const basePrice = selectedIds.length === 4 
    ? BUNDLE_PRICE 
    : selectedIds.reduce((sum, id) => sum + (VBV_MODULES.find(m => m.id === id)?.price || 0), 0);

  // Calculate final price with discount
  let totalPrice = basePrice;
  if (appliedDiscount) {
    if (appliedDiscount.percentOff) {
      totalPrice = basePrice * (1 - appliedDiscount.percentOff / 100);
    } else if (appliedDiscount.amountOff) {
      totalPrice = Math.max(0, basePrice - appliedDiscount.amountOff);
    }
  }

  const isBundle = selectedIds.length === 4;
  const bundleDiscount = FULL_PRICE - BUNDLE_PRICE;
  const discountPercent = Math.round((bundleDiscount / FULL_PRICE) * 100);

  const toggleModule = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleApplyDiscount = async () => {
    if (!discountCode) return;
    
    setIsCheckingDiscount(true);
    setDiscountError(null);

    try {
      const response = await fetch('/api/validate-discount', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: discountCode }),
      });

      const data = await response.json();

      if (response.ok) {
        setAppliedDiscount(data);
        setDiscountError(null);
      } else {
        setDiscountError(data.error || 'Code ungültig');
        setAppliedDiscount(null);
      }
    } catch (err) {
      setDiscountError('Fehler bei der Prüfung');
    } finally {
      setIsCheckingDiscount(false);
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingData(prev => ({ ...prev, selectedModuleIds: selectedIds }));
    setStep('payment');
  };

  const handlePaymentSuccess = async (paymentIntentId: string) => {
    // Notify provider
    try {
      await fetch('/api/notify-provider', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: bookingData,
          modules: VBV_MODULES.filter(m => selectedIds.includes(m.id)).map(m => m.name),
          totalPrice,
          paymentIntentId,
          discountName: appliedDiscount?.name || 'Keiner'
        }),
      });
    } catch (err) {
      console.error("Notification failed", err);
    }
    setStep('success');
  };

  return (
    <div className="min-h-screen bg-brand-bg">
      <ScrollToTop />
      <Navbar />
      
      <Routes>
        <Route path="/" element={
            <MainLanding 
              selectedIds={selectedIds}
              setSelectedIds={setSelectedIds}
              step={step}
              setStep={setStep}
              bookingData={bookingData}
              setBookingData={setBookingData}
              totalPrice={totalPrice}
              isBundle={isBundle}
              bundleDiscount={bundleDiscount}
              discountPercent={discountPercent}
              toggleModule={toggleModule}
              handleBookingSubmit={handleBookingSubmit}
              handlePaymentSuccess={handlePaymentSuccess}
              discountCode={discountCode}
              setDiscountCode={setDiscountCode}
              appliedDiscount={appliedDiscount}
              handleApplyDiscount={handleApplyDiscount}
              isCheckingDiscount={isCheckingDiscount}
              discountError={discountError}
            />
        } />
        <Route path="/module-details" element={<ModuleDetails />} />
        <Route path="/impressum" element={<Impressum />} />
        <Route path="/datenschutz" element={<Datenschutz />} />
        <Route path="/agb" element={<AGB />} />
      </Routes>

      <footer id="kontakt" className="py-24 px-6 bg-brand-primary text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-[120px]" />
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-20 items-center border-b border-white/10 pb-20 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <span className="text-3xl font-bold tracking-tight">Kathiago</span>
              </div>
              <p className="text-white/60 text-xl max-w-md leading-relaxed">
                Deine moderne Plattform für die VBV-Prüfungsvorbereitung in der Schweiz – seit 2020. Seriös, digital und zukunftsorientiert.
              </p>
            </div>
            <div className="md:text-right">
              <p className="text-white/40 text-sm font-bold uppercase tracking-widest mb-4">Fragen zum Einstieg?</p>
              <a href="mailto:info@kathiago.ch" className="text-3xl font-bold tracking-tight hover:text-brand-accent transition-colors block mb-4">info@kathiago.ch</a>
              <div className="flex md:justify-end gap-6 text-white/60 font-medium">
                <Link to="/impressum" className="hover:text-white transition-colors">Impressum</Link>
                <Link to="/datenschutz" className="hover:text-white transition-colors">Datenschutz</Link>
                <Link to="/agb" className="hover:text-white transition-colors">AGB</Link>
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-white/30 text-sm font-medium">
            <div>© 2020 - 2026 Kathiago. Alle Rechte vorbehalten.</div>
            <div className="flex items-center gap-2">
              Made with <span className="text-brand-accent">❤</span> for career changers in Switzerland.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
