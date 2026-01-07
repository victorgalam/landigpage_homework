
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Tours } from './components/Tours';
import { Gallery } from './components/Gallery';
import { TourPlanner } from './components/TourPlanner';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { api, Lead, LeadStatus } from './services/api';
import { MessageSquare, Phone } from 'lucide-react';

type View = 'main' | 'admin';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentView, setCurrentView] = useState<View>('main');
  const [leads, setLeads] = useState<Lead[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    // Initial fetch for admin view
    if (currentView === 'admin') {
      refreshLeads();
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  const refreshLeads = async (status?: LeadStatus) => {
    try {
      const l = await api.getLeads(status ? { status } : undefined);
      setLeads(l);
    } catch (err) {
      console.warn("Could not fetch leads");
    }
  };

  const updateLead = async (id: string, status: LeadStatus) => {
    try {
      await api.updateLeadStatus(id, status);
      refreshLeads();
    } catch (err) {
      console.error(err);
    }
  };

  const navigateToHome = () => {
    setCurrentView('main');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Clear hash from URL
    if (window.location.hash) {
      window.history.pushState("", document.title, window.location.pathname + window.location.search);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 font-['Assistant'] relative">
      <Navbar
        isScrolled={isScrolled}
        onAdminToggle={() => setCurrentView(currentView === 'admin' ? 'main' : 'admin')}
        onHomeClick={navigateToHome}
      />

      {/* Floating CTA */}
      <div className="fixed bottom-8 left-8 z-40 flex flex-col gap-3">
        <a
          href="https://wa.me/972501234567"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform active:scale-95"
          title="שלחו לי הודעה בוואטסאפ"
        >
          <MessageSquare size={28} />
        </a>
        <a
          href="tel:0501234567"
          className="w-14 h-14 bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform active:scale-95"
          title="התקשרו אלי"
        >
          <Phone size={28} />
        </a>
      </div>

      <main>
        {currentView === 'admin' ? (
          <section className="pt-32 pb-24 px-6 bg-stone-50 min-h-screen animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                <div>
                  <h2 className="text-4xl font-black text-emerald-900 mb-2">ניהול פניות</h2>
                  <p className="text-stone-500">צפייה וניהול של כל המטיילים שהשאירו פרטים באתר</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['all', ...Object.values(LeadStatus)].map(s => (
                    <button
                      key={s}
                      onClick={() => refreshLeads(s === 'all' ? undefined : s as LeadStatus)}
                      className="px-5 py-2.5 bg-white border border-stone-200 rounded-2xl text-sm font-bold text-stone-700 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all shadow-sm active:scale-95"
                    >
                      {s === 'all' ? 'הכל' : s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] overflow-hidden border border-stone-100">
                <div className="overflow-x-auto">
                  <table className="w-full text-right">
                    <thead>
                      <tr className="bg-stone-50 border-b border-stone-100">
                        <th className="p-6 text-stone-400 font-bold uppercase text-xs tracking-wider">לקוח</th>
                        <th className="p-6 text-stone-400 font-bold uppercase text-xs tracking-wider">עניין</th>
                        <th className="p-6 text-stone-400 font-bold uppercase text-xs tracking-wider">סטטוס</th>
                        <th className="p-6 text-stone-400 font-bold uppercase text-xs tracking-wider">תאריך</th>
                        <th className="p-6 text-stone-400 font-bold uppercase text-xs tracking-wider">פעולות</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-50">
                      {leads.length > 0 ? leads.map(l => (
                        <tr key={l.id} className="hover:bg-emerald-50/30 transition-colors">
                          <td className="p-6">
                            <div className="font-bold text-stone-900">{l.name}</div>
                            <div className="text-sm text-stone-500">{l.phone || l.email}</div>
                          </td>
                          <td className="p-6">
                            <div className="text-sm font-medium text-stone-700">{l.productInterest}</div>
                            {l.message && <div className="text-xs text-stone-400 mt-1 max-w-xs truncate">{l.message}</div>}
                          </td>
                          <td className="p-6">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase inline-block ${l.status === 'new' ? 'bg-blue-100 text-blue-600' :
                                l.status === 'contacted' ? 'bg-amber-100 text-amber-600' :
                                  l.status === 'converted' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'
                              }`}>
                              {l.status}
                            </span>
                          </td>
                          <td className="p-6 text-sm text-stone-500 font-medium">
                            {new Date(l.createdAt).toLocaleDateString('he-IL')}
                          </td>
                          <td className="p-6">
                            <select
                              className="bg-stone-100 border-none rounded-xl p-2.5 text-xs font-bold focus:ring-2 focus:ring-emerald-500 outline-none cursor-pointer"
                              value={l.status}
                              onChange={(e) => updateLead(l.id, e.target.value as LeadStatus)}
                            >
                              {Object.values(LeadStatus).map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                          </td>
                        </tr>
                      )) : (
                        <tr>
                          <td colSpan={5} className="p-20 text-center">
                            <div className="flex flex-col items-center gap-4 text-stone-300">
                              <MessageSquare size={48} strokeWidth={1} />
                              <p className="font-medium italic">אין פניות להצגה כרגע...</p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mt-8 text-center">
                <button
                  onClick={navigateToHome}
                  className="text-emerald-700 font-bold hover:underline"
                >
                  חזרה לעמוד הבית
                </button>
              </div>
            </div>
          </section>
        ) : (
          <div className="animate-in fade-in duration-700">
            <section id="hero">
              <Hero />
            </section>

            <section id="about" className="py-24 bg-white">
              <About />
            </section>

            <section id="tours" className="py-24 bg-stone-50">
              <Tours />
            </section>

            <section id="planner" className="py-24 bg-emerald-900 text-white overflow-hidden relative">
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                <img
                  src="/assets/hero-bg.jpg"
                  className="w-full h-full object-cover"
                  alt="background"
                />
              </div>
              <TourPlanner />
            </section>

            <section id="gallery" className="py-24 bg-white">
              <Gallery />
            </section>

            <section id="contact" className="py-24 bg-stone-50">
              <Contact />
            </section>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
