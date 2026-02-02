
import React, { useState } from 'react';
import { Recipe } from '../types';

interface RecipeViewProps {
  recipes: Recipe[];
}

const RecipeView: React.FC<RecipeViewProps> = ({ recipes }) => {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(recipes.map(r => r.category)))];
  const filteredRecipes = recipes.filter(r => filter === 'All' || r.category === filter);

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
            <h2 className="text-4xl font-serif font-bold text-cocoa-green">Recipe Collection</h2>
            <p className="text-stone-500 mt-1 font-medium">Internal standard for drink preparation.</p>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide bg-white p-2 rounded-2xl shadow-sm">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-xl font-black text-[10px] uppercase tracking-[0.15em] transition-all duration-300 ${
                filter === cat ? 'bg-cocoa-green text-cocoa-gold shadow-md' : 'bg-transparent text-stone-400 hover:text-cocoa-green'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredRecipes.map(recipe => (
          <div 
            key={recipe.id}
            onClick={() => setSelectedRecipe(recipe)}
            className="bg-white rounded-[2.5rem] overflow-hidden shadow-xl border border-cocoa-cream-dark cursor-pointer group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
          >
            <div className="h-64 relative overflow-hidden">
              <img src={recipe.image} alt={recipe.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
              <div className="absolute top-6 left-6 bg-cocoa-green/90 backdrop-blur-md px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-cocoa-gold shadow-lg">
                {recipe.category}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-cocoa-green/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                  <p className="text-white text-xs font-bold flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      Click to expand
                  </p>
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-serif font-bold mb-4 text-cocoa-green group-hover:text-cocoa-gold transition-colors">{recipe.name}</h3>
              <div className="flex flex-wrap gap-2">
                {recipe.allergens.map(a => (
                  <span key={a} className="text-[10px] font-black uppercase tracking-widest bg-stone-50 text-stone-400 px-3 py-1 rounded-lg border border-stone-100">
                    {a}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {selectedRecipe && (
        <div className="fixed inset-0 bg-cocoa-green/80 z-[100] flex items-center justify-center p-4 backdrop-blur-md overflow-hidden animate-in fade-in duration-300">
          <div className="bg-cocoa-cream w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[3rem] relative shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] border border-cocoa-gold/20 animate-in zoom-in-95 duration-500">
            <button 
              onClick={() => setSelectedRecipe(null)}
              className="absolute top-8 right-8 bg-white/30 backdrop-blur-xl w-12 h-12 rounded-2xl flex items-center justify-center hover:bg-white hover:text-cocoa-green text-white transition-all z-20 active:scale-90"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="relative h-80 overflow-hidden">
                <img src={selectedRecipe.image} alt={selectedRecipe.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-cocoa-cream via-transparent to-transparent"></div>
            </div>
            
            <div className="px-10 pb-12 -mt-16 relative z-10 space-y-10">
              <header className="text-center space-y-3">
                <h3 className="text-5xl font-serif font-bold text-cocoa-green tracking-tight">{selectedRecipe.name}</h3>
                <div className="flex items-center justify-center gap-4">
                    <span className="h-px bg-cocoa-gold/30 w-12"></span>
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-cocoa-gold bg-cocoa-green px-6 py-2 rounded-full shadow-lg">{selectedRecipe.category}</span>
                    <span className="h-px bg-cocoa-gold/30 w-12"></span>
                </div>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <section className="bg-white p-8 rounded-[2rem] shadow-sm border border-cocoa-cream-dark">
                  <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-cocoa-gold mb-6 border-b border-cocoa-cream-dark pb-3">Essential Components</h4>
                  <ul className="space-y-4">
                    {selectedRecipe.ingredients.map((ing, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <div className="w-2 h-2 rounded-full bg-cocoa-gold mt-1.5" />
                        <span className="text-stone-600 font-bold text-sm leading-tight">{ing}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="bg-white p-8 rounded-[2rem] shadow-sm border border-cocoa-cream-dark flex flex-col">
                  <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-cocoa-gold mb-6 border-b border-cocoa-cream-dark pb-3">Dietary Info</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedRecipe.allergens.length > 0 ? (
                      selectedRecipe.allergens.map(a => (
                        <span key={a} className="bg-cocoa-green text-cocoa-gold px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest">{a}</span>
                      ))
                    ) : (
                      <span className="text-xs font-serif italic text-stone-400">Allergen friendly recipe.</span>
                    )}
                  </div>
                  <div className="mt-auto pt-6">
                      <p className="text-[10px] text-stone-300 font-bold italic">Always verify ingredients before serving allergy-prone guests.</p>
                  </div>
                </section>
              </div>

              <section className="bg-cocoa-green text-white p-10 rounded-[3rem] shadow-2xl space-y-6">
                <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-cocoa-gold">The Golden Method</h4>
                <p className="text-stone-200 leading-relaxed text-xl font-serif italic">
                  {selectedRecipe.method}
                </p>
              </section>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecipeView;
