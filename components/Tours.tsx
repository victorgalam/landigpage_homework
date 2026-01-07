
import React, { useEffect, useState } from 'react';
import { api, Product } from '../services/api';
import { Layers, ShieldCheck } from 'lucide-react';

export const Tours: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getProducts().then(data => {
      setProducts(data);
      setLoading(false);
    });
  }, []);

  const handleOrder = (tourName: string) => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      // Dispatch a custom event to pre-fill the contact form
      window.dispatchEvent(new CustomEvent('selectTour', { detail: tourName }));
    }
  };

  if (loading) return <div className="text-center py-20">טוען חוויות...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-emerald-600 font-bold tracking-widest uppercase text-sm mb-4">מה בתפריט</h2>
        <h3 className="text-4xl font-black text-stone-900">הסיורים המבוקשים ביותר</h3>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {products.map((product) => (
          <div key={product.id} className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col h-full">
            <div className="h-64 overflow-hidden relative">
              <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              {!product.inStock && (
                <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center">
                  <span className="bg-white text-stone-900 px-4 py-2 rounded-full font-black text-sm">ההרשמה נסגרה</span>
                </div>
              )}
              <div className="absolute top-4 right-4 flex gap-2">
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase bg-white/90 text-stone-800`}>
                  {product.model}
                </span>
              </div>
            </div>
            <div className="p-8 flex-grow flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-2xl font-black text-stone-900">{product.name}</h4>
                <span className="text-emerald-600 font-bold">₪{product.price}</span>
              </div>
              
              <div className="flex gap-4 mb-6 text-stone-400">
                <div className="flex items-center gap-1 text-xs">
                  <Layers size={14} /> רמה {product.positions}
                </div>
                <div className="flex items-center gap-1 text-xs uppercase">
                  <ShieldCheck size={14} /> {product.color} edition
                </div>
              </div>

              <ul className="space-y-2 mb-8 flex-grow">
                {product.features.map(f => (
                  <li key={f} className="text-sm text-stone-600 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                    {f}
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => handleOrder(product.name)}
                disabled={!product.inStock}
                className="w-full bg-stone-100 hover:bg-emerald-600 hover:text-white text-stone-600 font-bold py-3 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                הזמן עכשיו
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
