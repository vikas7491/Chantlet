/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Plus, Check, Trash2, Globe, Sparkles } from 'lucide-react';
import { Mantra } from '../types';

interface MantraLibraryProps {
  mantras: Mantra[];
  activeMantra: Mantra;
  onSelectMantra: (mantra: Mantra) => void;
  onAddCustomMantra: (name: string, translation: string, category: 'SHAIVA' | 'VAISHNAVA' | 'CUSTOM') => void;
  onDeleteCustomMantra?: (id: string) => void;
}

type FilterCategory = 'ALL' | 'SHAIVA' | 'VAISHNAVA' | 'CUSTOM';

export default function MantraLibrary({
  mantras,
  activeMantra,
  onSelectMantra,
  onAddCustomMantra,
  onDeleteCustomMantra,
}: MantraLibraryProps) {
  const [selectedFilter, setSelectedFilter] = useState<FilterCategory>('ALL');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newMantraName, setNewMantraName] = useState('');
  const [newMantraTrans, setNewMantraTrans] = useState('');
  const [newMantraCat, setNewMantraCat] = useState<'SHAIVA' | 'VAISHNAVA' | 'CUSTOM'>('CUSTOM');

  const categories: FilterCategory[] = ['ALL', 'SHAIVA', 'VAISHNAVA', 'CUSTOM'];

  // Filter mantras
  const filteredMantras = mantras.filter((mantra) => {
    if (selectedFilter === 'ALL') return true;
    return mantra.category === selectedFilter;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMantraName.trim()) return;

    onAddCustomMantra(
      newMantraName.trim(),
      newMantraTrans.trim() || '“May divine consciousness support my path.”',
      newMantraCat
    );

    // Reset Form Input
    setNewMantraName('');
    setNewMantraTrans('');
    setNewMantraCat('CUSTOM');
    setShowAddForm(false);
  };

  return (
    <div className="w-full max-w-md mx-auto flex flex-col gap-6 md:p-2">
      {/* 1. Header Section */}
      <header className="px-1">
        <h2 className="text-3xl font-display font-bold text-stone-800">
          Mantra Library
        </h2>
        <p className="text-xs text-stone-500 mt-1.5 leading-relaxed font-semibold">
          Select or compose the target formulation of syllables to ground your meditation stream.
        </p>
      </header>

      {/* 2. Swappable Filter Tabs */}
      <nav className="flex justify-between items-center bg-stone-200/50 p-1.5 rounded-xl border border-stone-200/30">
        {categories.map((cat) => (
          <button
            key={cat}
            id={`tab-filter-${cat.toLowerCase()}`}
            onClick={() => setSelectedFilter(cat)}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg tracking-wider transition-all duration-300 uppercase ${
              selectedFilter === cat
                ? 'bg-stone-800 text-white shadow-sm'
                : 'text-stone-500 hover:text-stone-800 hover:bg-stone-100/50'
            }`}
          >
            {cat}
          </button>
        ))}
      </nav>

      {/* 3. Active Anchor Zone */}
      <section className="flex flex-col gap-2 bg-gradient-to-br from-amber-50/20 to-white border border-stone-100/80 p-1 rounded-2xl">
        <span className="text-[10px] tracking-widest uppercase font-bold text-stone-400 px-3 pt-2.5 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
          CURRENTLY ACTIVE JAPA FOCUS
        </span>

        <div className="bg-white border-2 border-amber-600/60 rounded-xl p-5 shadow-sm transition-all duration-300">
          <div className="flex justify-between items-start gap-2">
            <div className="flex flex-col gap-1 max-w-[80%]">
              <h4 className="text-xl font-display font-semibold text-stone-800">
                {activeMantra.name}
              </h4>
              <p className="text-xs text-stone-500 italic font-medium leading-relaxed">
                {activeMantra.translation}
              </p>
            </div>
            
            <span className="px-2.5 py-0.5 bg-amber-50 hover:bg-amber-100 text-[10px] text-amber-700 font-bold tracking-wider rounded-full border border-amber-100 uppercase transition-all">
              {activeMantra.category}
            </span>
          </div>

          <div className="mt-4 pt-3 border-t border-stone-100 flex justify-between items-center text-[11px] text-stone-500 font-semibold tracking-wide">
            <span>Syllable Stream Active</span>
            <span className="text-stone-800 font-bold">
              Lifetime: {activeMantra.repetitions.toLocaleString()} repetitions
            </span>
          </div>
        </div>
      </section>

      {/* 4. Scrollable list of and selector for available mantras */}
      <section className="flex flex-col gap-3 min-h-[220px]">
        <div className="flex justify-between items-center px-1">
          <span className="text-[10.5px] uppercase font-bold tracking-widest text-stone-400">
            Available Syllables
          </span>
          <span className="text-[10px] font-semibold text-stone-500">
            Showing {filteredMantras.length} items
          </span>
        </div>

        <div className="flex flex-col gap-3 max-h-[300px] overflow-y-auto pr-1">
          {filteredMantras.length === 0 ? (
            <div className="text-center py-10 bg-white rounded-xl border border-dashed border-stone-200">
              <p className="text-xs text-stone-500 font-medium">
                No custom mantras found in this category.
              </p>
              <button
                onClick={() => {
                  setSelectedFilter('ALL');
                  setShowAddForm(true);
                }}
                className="mt-3 text-xs text-amber-700 font-bold hover:underline"
              >
                Compose one now
              </button>
            </div>
          ) : (
            filteredMantras.map((mantra) => {
              const isActive = mantra.id === activeMantra.id;
              return (
                <div
                  key={mantra.id}
                  id={`mantra-node-${mantra.id}`}
                  className={`bg-white rounded-xl border p-4 flex justify-between items-center gap-4 transition-all duration-300 ${
                    isActive
                      ? 'border-amber-600/30 bg-amber-50/5 shadow-sm'
                      : 'border-stone-100 hover:border-stone-200'
                  }`}
                >
                  <div className="flex-grow flex flex-col gap-1 select-none">
                    <div className="flex items-center gap-2">
                      <h4 className="text-base font-display font-bold text-stone-800">
                        {mantra.name}
                      </h4>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      )}
                    </div>
                    <p className="text-xs text-stone-500 italic leading-snug font-medium line-clamp-1">
                      {mantra.translation}
                    </p>
                    <span className="text-[10px] text-stone-400 font-semibold uppercase tracking-wider mt-1.5">
                      Lifetime: {mantra.repetitions.toLocaleString()} repetitions
                    </span>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    {/* Delete button for custom mantras */}
                    {mantra.isCustom && onDeleteCustomMantra && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm(`Would you like to remove "${mantra.name}" from your local repository?`)) {
                            onDeleteCustomMantra(mantra.id);
                          }
                        }}
                        className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                        title="Delete custom mantra"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {isActive ? (
                      <span className="px-3 py-1.5 text-xs text-emerald-700 bg-emerald-50 rounded-lg font-bold border border-emerald-100 flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" />
                        Active
                      </span>
                    ) : (
                      <button
                        onClick={() => onSelectMantra(mantra)}
                        className="px-3 py-1.5 text-xs text-amber-700 bg-amber-50 border border-amber-100 hover:bg-amber-100 hover:text-amber-800 rounded-lg font-bold transition-all"
                      >
                        [ Set ]
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* 5. Custom Creation Entry Component */}
      <section className="w-full mt-2">
        {showAddForm ? (
          <form
            onSubmit={handleSubmit}
            className="bg-stone-50 border border-stone-200 rounded-2xl p-5 shadow-sm flex flex-col gap-4 animate-in fade-in slide-in-from-bottom duration-300"
          >
            <h3 className="text-sm font-semibold tracking-wide uppercase text-stone-700">
              Compose Your Custom Mantra
            </h3>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-stone-500 font-bold uppercase tracking-wider">
                Mantra Phrase (Traditional syllables)
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Om Gan Ganapataye Namaha"
                value={newMantraName}
                onChange={(e) => setNewMantraName(e.target.value)}
                className="bg-white border border-stone-200 rounded-xl py-2.5 px-3.5 text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-stone-500 font-bold uppercase tracking-wider">
                English Translation or Context
              </label>
              <input
                type="text"
                placeholder="e.g. I bow to Ganesha, the remover of all obstacles"
                value={newMantraTrans}
                onChange={(e) => setNewMantraTrans(e.target.value)}
                className="bg-white border border-stone-200 rounded-xl py-2.5 px-3.5 text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-stone-500 font-bold uppercase tracking-wider">
                Traditional Stream
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['SHAIVA', 'VAISHNAVA', 'CUSTOM'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setNewMantraCat(cat)}
                    className={`py-1.5 text-xs font-semibold rounded-lg tracking-wider transition-all border ${
                      newMantraCat === cat
                        ? 'bg-amber-600 text-white border-amber-600'
                        : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="flex-1 py-2.5 text-xs text-stone-600 bg-white border border-stone-200 hover:bg-stone-100 font-bold rounded-xl transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 text-xs text-white bg-stone-800 hover:bg-stone-900 font-bold rounded-xl transition-all shadow-sm"
              >
                Save Sacred Mantra
              </button>
            </div>
          </form>
        ) : (
          <button
            onClick={() => setShowAddForm(true)}
            id="btn-add-custom-mantra"
            className="w-full py-4 text-sm font-semibold text-stone-500 border-2 border-dashed border-stone-200/80 hover:border-amber-500/50 hover:text-amber-700 bg-white rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer group"
          >
            <Plus className="w-4 h-4 group-hover:scale-110 transition-transform text-stone-400 group-hover:text-amber-600" />
            + Add Custom Family Mantra
          </button>
        )}
      </section>
    </div>
  );
}
