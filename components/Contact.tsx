
import React, { useState, useEffect } from 'react';
import { Phone, Mail, Send, MapPin, CheckCircle2 } from 'lucide-react';
import { api } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';

export const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('ייעוץ כללי');
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  useEffect(() => {
    const handleSelectTour = (e: any) => {
      const tourName = e.detail;
      setSelectedProduct(tourName);
      setFormState(prev => ({
        ...prev,
        message: `היי דנה, אשמח לפרטים לגבי ${tourName}`
      }));
    };

    window.addEventListener('selectTour', handleSelectTour);
    return () => window.removeEventListener('selectTour', handleSelectTour);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await api.createLead({
        ...formState,
        source: 'website_main_contact',
        productInterest: selectedProduct
      });
      setIsSuccess(true);
      setFormState({ name: '', email: '', phone: '', message: '' });
    } catch (err: any) {
      alert(err.message || 'משהו השתבש, נסו שוב מאוחר יותר.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-[3rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-stone-100 grid md:grid-cols-2">
        
        {/* Left Side: Info */}
        <div className="bg-emerald-900 p-12 md:p-20 text-white flex flex-col justify-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-400 rounded-full blur-[100px]"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600 rounded-full blur-[100px]"></div>
          </div>

          <div className="relative z-10">
            <h2 className="text-emerald-400 font-bold tracking-widest uppercase text-sm mb-4">בואו נדבר</h2>
            <h3 className="text-4xl md:text-5xl font-black mb-8 leading-tight">ההרפתקה הבאה שלכם מתחילה כאן.</h3>
            <p className="text-emerald-100/70 text-lg mb-12 leading-relaxed">
              השאירו פרטים ואחזור אליכם עם הצעה לטיול שלא תשכחו. 
              אני זמינה לכל שאלה, מהתייעצות על מסלול ועד תכנון אירוע חברה מלא.
            </p>
            
            <div className="space-y-8">
              <a href="tel:0501234567" className="flex items-center gap-5 group cursor-pointer">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                  <Phone size={28} />
                </div>
                <div>
                  <p className="text-xs text-emerald-400/60 uppercase font-bold">טלפון</p>
                  <span className="text-xl font-bold group-hover:text-emerald-400 transition-colors">050-1234567</span>
                </div>
              </a>
              
              <div className="flex items-center gap-5 group">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                  <Mail size={28} />
                </div>
                <div>
                  <p className="text-xs text-emerald-400/60 uppercase font-bold">אימייל</p>
                  <span className="text-xl font-bold group-hover:text-emerald-400 transition-colors">dana@trails.co.il</span>
                </div>
              </div>

              <div className="flex items-center gap-5 group">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                  <MapPin size={28} />
                </div>
                <div>
                  <p className="text-xs text-emerald-400/60 uppercase font-bold">מיקום</p>
                  <span className="text-xl font-bold group-hover:text-emerald-400 transition-colors">צפון הארץ והסביבה</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form / Success */}
        <div className="p-12 md:p-20 flex flex-col justify-center min-h-[500px]">
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full"
              >
                <h4 className="text-2xl font-black text-black mb-8">השאירו הודעה</h4>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 gap-6">
                    <div className="relative">
                      <input 
                        required
                        type="text" 
                        value={formState.name}
                        onChange={(e) => setFormState({...formState, name: e.target.value})}
                        className="peer w-full bg-stone-50 border-b-2 border-stone-300 py-4 px-1 text-black focus:border-emerald-500 outline-none transition-all placeholder-transparent"
                        placeholder="שם מלא"
                        id="name"
                      />
                      <label htmlFor="name" className="absolute right-1 top-4 text-black text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-emerald-700 font-bold">שם מלא</label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="relative">
                        <input 
                          required
                          type="tel" 
                          value={formState.phone}
                          onChange={(e) => setFormState({...formState, phone: e.target.value})}
                          className="peer w-full bg-stone-50 border-b-2 border-stone-300 py-4 px-1 text-black focus:border-emerald-500 outline-none transition-all placeholder-transparent"
                          placeholder="טלפון"
                          id="phone"
                        />
                        <label htmlFor="phone" className="absolute right-1 top-4 text-black text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-emerald-700 font-bold">טלפון</label>
                      </div>
                      <div className="relative">
                        <input 
                          type="email" 
                          value={formState.email}
                          onChange={(e) => setFormState({...formState, email: e.target.value})}
                          className="peer w-full bg-stone-50 border-b-2 border-stone-300 py-4 px-1 text-black focus:border-emerald-500 outline-none transition-all placeholder-transparent"
                          placeholder="אימייל"
                          id="email"
                        />
                        <label htmlFor="email" className="absolute right-1 top-4 text-black text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-emerald-700 font-bold">אימייל (אופציונלי)</label>
                      </div>
                    </div>

                    <div className="relative">
                      <textarea 
                        rows={3}
                        value={formState.message}
                        onChange={(e) => setFormState({...formState, message: e.target.value})}
                        className="peer w-full bg-stone-50 border-b-2 border-stone-300 py-4 px-1 text-black focus:border-emerald-500 outline-none transition-all placeholder-transparent resize-none"
                        placeholder="הודעה"
                        id="message"
                      ></textarea>
                      <label htmlFor="message" className="absolute right-1 top-4 text-black text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-emerald-700 font-bold">ספרו לי קצת על הטיול...</label>
                    </div>
                  </div>

                  <button 
                    disabled={isSubmitting}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-5 rounded-2xl shadow-lg shadow-emerald-200 transition-all transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <Send size={20} />
                        <span>שלח הודעה לדנה</span>
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle2 size={48} />
                </div>
                <h4 className="text-3xl font-black text-black mb-4">תודה רבה!</h4>
                <p className="text-black text-lg mb-8 leading-relaxed">
                  הפרטים שלך הגיעו אלי. אני בדיוק בשטח, אבל ברגע שתהיה לי קליטה אני חוזרת אליך עם כל המידע.
                </p>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="text-emerald-700 font-bold hover:underline"
                >
                  שלח הודעה נוספת
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
