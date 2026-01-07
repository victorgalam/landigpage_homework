
import React from 'react';

export const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
              alt="דנה בשטח" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-emerald-600 text-white p-8 rounded-2xl hidden lg:block shadow-xl">
            <span className="block text-4xl font-black">20</span>
            <span className="text-sm font-medium uppercase tracking-wider">שנות ניסיון בשטח</span>
          </div>
        </div>
        
        <div className="space-y-6">
          <h2 className="text-emerald-600 font-bold tracking-widest uppercase text-sm">קצת עלי</h2>
          <h3 className="text-4xl font-black text-stone-900 leading-tight">היי, אני דנה. <br />מטיילת מאז שאני זוכרת את עצמי.</h3>
          
          <div className="space-y-4 text-lg text-stone-600 leading-relaxed">
            <p>
              נולדתי וגדלתי בין הרי הגליל, שם למדתי להכיר כל שביל, מעיין ופינה נסתרת. הטיול הראשון שלי היה בגיל שנתיים על המנשא של אבא, ומאז לא הפסקתי ללכת.
            </p>
            <p>
              את השירות הצבאי שלי עשיתי ב<strong>יחידה מובחרת</strong>, שם שכללתי את יכולות הניווט, ההישרדות וההובלה שלי בתנאי שטח מורכבים. הניסיון הצבאי העניק לי את הכלים להוביל קבוצות בביטחון מלא ובמקצועיות חסרת פשרות.
            </p>
            <p>
              אני מאמינה שטיול הוא לא רק מעבר מנקודה א' ל-ב', אלא הזדמנות להתחבר לשקט של הטבע, להיסטוריה של הארץ ולעצמנו.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 pt-6 border-t border-stone-100">
            <div>
              <h4 className="font-bold text-stone-900">גיל</h4>
              <p className="text-stone-500">22 (נפש של בת 80 בשטח)</p>
            </div>
            <div>
              <h4 className="font-bold text-stone-900">מומחיות</h4>
              <p className="text-stone-500">ניווט שטח וסיורי בוטיק</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
