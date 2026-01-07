
import React from 'react';

const GALLERY_IMAGES = [
  {
    url: '/assets/hero-bg.jpg',
    title: 'הרי הגליל בשקיעה',
    location: 'צפון'
  },
  {
    url: '/assets/desert.jpg',
    title: 'מכתש רמון העוצמתי',
    location: 'נגב'
  },
  {
    url: '/assets/deadsea.jpg',
    title: 'ים המלח בשעת זריחה',
    location: 'דרום'
  },
  {
    url: '/assets/springs.jpg',
    title: 'נחלים שוצפים בגולן',
    location: 'רמת הגולן'
  },
  {
    url: '/assets/jerusalem.jpg',
    title: 'סמטאות ירושלים העתיקה',
    location: 'ירושלים'
  },
  {
    url: 'https://images.unsplash.com/photo-1496482475496-a91f31e03ca9?auto=format&fit=crop&w=800&q=80', // Unique Unsplash for Shefela bloom
    title: 'פריחה אביבית בשפלה',
    location: 'השפלה'
  },
  {
    url: 'https://images.unsplash.com/photo-1558285549-2b06f7956897?auto=format&fit=crop&w=800&q=80', // Unique Unsplash for Masada
    title: 'מצדה והים האדום',
    location: 'דרום'
  },
  {
    url: 'https://images.unsplash.com/photo-1528666205774-88339f4007f3?auto=format&fit=crop&w=800&q=80', // Unique Unsplash for Tel Aviv
    title: 'חופי תל אביב',
    location: 'מרכז'
  },
  {
    url: 'https://images.unsplash.com/photo-1518005393694-811c759c2356?auto=format&fit=crop&w=800&q=80', // Unique Unsplash for Hermon snow
    title: 'החרמון המושלג',
    location: 'חרמון'
  },
  {
    url: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&q=80', // Unique Unsplash for Haifa
    title: 'הגנים הבהאיים בחיפה',
    location: 'חיפה'
  },
  {
    url: 'https://images.unsplash.com/photo-1528642466442-794689405d49?auto=format&fit=crop&w=800&q=80', // Unique Unsplash for Eilat Red Canyon
    title: 'הקניון האדום',
    location: 'אילת'
  },
  {
    url: 'https://images.unsplash.com/photo-1582234372722-50d7ccc30ebd?auto=format&fit=crop&w=800&q=80', // Unique Unsplash for Jezreel Valley
    title: 'עמק יזרעאל',
    location: 'צפון'
  }
];

export const Gallery: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-emerald-600 font-bold tracking-widest uppercase text-sm mb-4">אלבום השטח</h2>
        <h3 className="text-4xl font-black text-stone-900">ישראל מזוויות שלא הכרתם</h3>
        <p className="mt-4 text-stone-600 max-w-xl mx-auto">
          כל תמונה היא רגע אמיתי מהשטח. מהחרמון ועד אילת, כל פינה בארץ הזאת מספרת סיפור.
        </p>
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
        {GALLERY_IMAGES.map((img, idx) => (
          <div key={idx} className="relative group overflow-hidden rounded-2xl shadow-lg break-inside-avoid">
            <img
              src={img.url}
              alt={img.title}
              loading="lazy"
              className="w-full object-cover transform group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
              <span className="text-emerald-400 text-[10px] font-bold uppercase tracking-widest mb-1">{img.location}</span>
              <h4 className="text-white text-base font-bold">{img.title}</h4>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <p className="text-stone-500 italic">"היופי נמצא בכל פינה, צריך רק לדעת איפה לחפש." - דנה</p>
      </div>
    </div>
  );
};
