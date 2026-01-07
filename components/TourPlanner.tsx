
import React, { useState } from 'react';
import { generateTourPlan } from '../services/geminiService';

export const TourPlanner: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<any>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    try {
      const result = await generateTourPlan(prompt);
      setPlan(result);
    } catch (err) {
      alert('משהו השתבש בתכנון הטיול. נסו שוב מאוחר יותר.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-emerald-400 font-bold tracking-widest uppercase text-sm mb-4">מתכנן הטיולים החכם שלי</h2>
        <h3 className="text-4xl font-black mb-6">בואו נבנה לכם מסלול אישי</h3>
        <p className="text-emerald-100 text-lg max-w-2xl mx-auto">
          תכתבו לי מה בא לכם - טיול משפחתי רגוע בגליל? טרק מאתגר בנגב? או סתם יום של מעיינות ובירות?
          ה-AI שלי (שאומן על כל השבילים שעברתי בהם) יבנה לכם הצעה ראשונית.
        </p>
      </div>

      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20">
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="למשל: 'טיול של יומיים בצפון עם ילדים, בדגש על מים ואוכל טוב'"
            className="flex-grow bg-white/20 border border-white/30 rounded-2xl px-6 py-4 text-white placeholder-emerald-100/50 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          />
          <button
            onClick={handleGenerate}
            disabled={loading}
            className={`bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-4 px-8 rounded-2xl transition-all flex items-center justify-center min-w-[160px] ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {loading ? (
              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : 'תכנני לי!'}
          </button>
        </div>

        {plan && (
          <div className="mt-12 space-y-8 animate-fade-in">
            <div className="border-b border-white/20 pb-6">
              <h4 className="text-3xl font-black text-emerald-300 mb-2">{plan.itineraryTitle}</h4>
              <p className="text-emerald-50 text-lg leading-relaxed">{plan.summary}</p>
            </div>

            <div className="grid gap-6">
              {plan.days.map((day: any) => (
                <div key={day.dayNumber} className="bg-white/5 rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="bg-emerald-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
                      {day.dayNumber}
                    </span>
                    <h5 className="text-xl font-bold">{day.location}</h5>
                  </div>
                  <ul className="list-disc list-inside space-y-2 mb-4 text-emerald-50/80 mr-4">
                    {day.activities.map((act: string, i: number) => (
                      <li key={i}>{act}</li>
                    ))}
                  </ul>
                  <div className="bg-emerald-500/20 p-4 rounded-xl border-r-4 border-emerald-500">
                    <p className="text-sm font-bold text-emerald-300 mb-1">טיפ ממני:</p>
                    <p className="text-sm italic">"{day.danaTip}"</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center pt-8">
              <p className="text-sm text-emerald-200 mb-4">אהבתם את המסלול? בואו נהפוך אותו למציאות!</p>
              <a href="#contact" className="inline-block bg-white text-emerald-900 font-bold py-3 px-8 rounded-full hover:bg-emerald-100 transition-all">
                תיאום הדרכה עם דנה
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
