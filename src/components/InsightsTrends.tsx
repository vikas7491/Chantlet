/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Award, Zap, Clock, Info, ChevronUp } from 'lucide-react';
import { PracticeDay } from '../types';

interface InsightsTrendsProps {
  weeklyData: PracticeDay[];
  dailyGoal: number;
  lifetimeTotal: number;
}

export default function InsightsTrends({
  weeklyData,
  dailyGoal,
  lifetimeTotal,
}: InsightsTrendsProps) {
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  // Calibration dimensions for SVG Chart
  const chartHeight = 160;
  const maxRepetitions = 1200;

  // Render heat-map tick marks based on typical simulated distributions
  const morningTmr = 15; // 4 AM to 6 AM (highly frequent in traditional Japa)
  const afternoonTmr = 6;  // 12 PM to 2 PM
  const eveningTmr = 11;  // 6 PM to 8 PM

  const renderTicks = (intensity: number) => {
    return (
      <div className="flex gap-[2px] items-center">
        {Array.from({ length: 18 }).map((_, i) => {
          const isActive = i < intensity;
          return (
            <span
              key={i}
              className={`w-[4px] h-[14px] rounded-sm transition-all duration-300 ${
                isActive
                  ? i < 6
                    ? 'bg-amber-600/40'
                    : i < 12
                    ? 'bg-amber-600/70'
                    : 'bg-amber-600'
                  : 'bg-stone-100/90'
              }`}
            />
          );
        })}
      </div>
    );
  };

  return (
    <div className="w-full max-w-md mx-auto flex flex-col gap-6 md:p-2">
      {/* 1. Header Section */}
      <header className="px-1">
        <h2 className="text-3xl font-display font-bold text-stone-800">
          Your Practice Journal
        </h2>
        <p className="text-xs text-stone-500 mt-1.5 leading-relaxed font-semibold">
          Insight engines parsing your motor movements into sacred devotional milestones.
        </p>
      </header>

      {/* 2. Weekly Consistency Chart Component */}
      <section className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <span className="text-[10px] tracking-widest uppercase font-bold text-stone-400">
            WEEKLY CONSISTENCY
          </span>
          <span className="text-xs text-amber-700 bg-amber-50 border border-amber-100/60 rounded-full py-0.5 px-2.5 font-bold">
            Target: {dailyGoal} daily
          </span>
        </div>

        {/* The Bar Graph Grid */}
        <div className="relative w-full mt-4 flex select-none">
          {/* Y Axis Labels (Left Side) */}
          <div className="flex flex-col justify-between text-[10px] font-semibold text-stone-400 h-[160px] pb-5 pr-2.5 text-right w-10">
            <span>1,200</span>
            <span>800</span>
            <span>400</span>
            <span className="pt-2">0</span>
          </div>

          {/* SVG Frame Area */}
          <div className="flex-grow flex flex-col h-[180px] relative">
            <div className="relative w-full h-[160px] border-b border-stone-200">
              {/* Horizontal grid guide lines */}
              <div className="absolute top-[0%] left-0 right-0 border-t border-stone-100/80 w-full pointer-events-none" />
              <div className="absolute top-[33.3%] left-0 right-0 border-t border-stone-100/80 w-full pointer-events-none" />
              <div className="absolute top-[66.6%] left-0 right-0 border-t border-stone-100/80 w-full pointer-events-none" />

              {/* Goal Target Line: Sliced straight across at the 1008 mark */}
              {/* Calculate 1008 goal percentage from bottom: (1008/1200) * 100 = 84% height from bottom, i.e., 16% from the top */}
              <div
                className="absolute left-0 right-0 border-t-2 border-dashed border-amber-500/50 w-full pointer-events-none z-10"
                style={{ top: `${((maxRepetitions - dailyGoal) / maxRepetitions) * 100}%` }}
              >
                <span className="absolute right-0 -top-4.5 bg-amber-50/90 text-[8px] text-amber-700 font-bold border border-amber-100/50 py-0.5 px-1.5 rounded-md tracking-wider">
                  [{dailyGoal} Daily Goal Line]
                </span>
              </div>

              {/* Individual Bar Columns */}
              <div className="absolute inset-0 flex justify-around items-end px-1">
                {weeklyData.map((day, idx) => {
                  const barHeightPercent = Math.min((day.count / maxRepetitions) * 100, 100);
                  const meetsGoal = day.count >= dailyGoal;

                  return (
                    <div
                      key={day.dayName}
                      className="flex flex-col items-center group relative w-7"
                      onMouseEnter={() => setHoveredBar(idx)}
                      onMouseLeave={() => setHoveredBar(null)}
                    >
                      {/* Floating tooltip on hover */}
                      {hoveredBar === idx && (
                        <div className="absolute -top-11 z-30 bg-stone-800 text-white text-[10px] font-bold py-1 px-2 rounded-lg shadow-lg flex flex-col items-center select-none animate-in fade-in zoom-in-95 duration-100">
                          <span>{day.count.toLocaleString()} reps</span>
                          <div className="w-1.5 h-1.5 bg-stone-800 rotate-45 transform translate-y-0.5" />
                        </div>
                      )}

                      {/* Bar Fill */}
                      <div
                        className={`w-5 rounded-t-sm transition-all duration-700 cubic-bezier(0.1, 0.8, 0.2, 1) cursor-pointer ${
                          meetsGoal
                            ? 'bg-amber-600 hover:bg-amber-500 shadow-sm shadow-amber-600/10'
                            : 'bg-stone-300 hover:bg-stone-400'
                        }`}
                        style={{ height: `${(barHeightPercent / 100) * 160}px` }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* X Axis Labels */}
            <div className="flex justify-around items-center pt-2 text-[10px] font-bold text-stone-500 tracking-wide">
              {weeklyData.map((day) => (
                <span key={day.dayName} className="w-7 text-center">
                  {day.dayName}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Daily Rhythms Component */}
      <section className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] tracking-widest uppercase font-bold text-stone-400">
            DAILY RHYTHMS (WHEN YOU CHANT)
          </span>
          <p className="text-[11px] text-stone-500 leading-normal font-semibold">
            Typical devotional alignment mapped through smart bracelet timestamp registers.
          </p>
        </div>

        <div className="flex flex-col gap-4 mt-2">
          {/* Morning Line */}
          <div className="flex justify-between items-center bg-stone-50/50 p-2.5 rounded-xl border border-stone-100/50">
            <div className="flex items-center gap-2 max-w-[50%]">
              <span className="text-lg">🌅</span>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-stone-800">Morning Block</span>
                <span className="text-[9px] text-stone-500 font-semibold uppercase">Brahma Muhurta (4am - 6am)</span>
              </div>
            </div>
            {renderTicks(morningTmr)}
          </div>

          {/* Afternoon Line */}
          <div className="flex justify-between items-center bg-stone-50/50 p-2.5 rounded-xl border border-stone-100/50">
            <div className="flex items-center gap-2 max-w-[50%]">
              <span className="text-lg">☀️</span>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-stone-800">Afternoon Block</span>
                <span className="text-[9px] text-stone-500 font-semibold uppercase">Midday (12pm - 2pm)</span>
              </div>
            </div>
            {renderTicks(afternoonTmr)}
          </div>

          {/* Evening Line */}
          <div className="flex justify-between items-center bg-stone-50/50 p-2.5 rounded-xl border border-stone-100/50">
            <div className="flex items-center gap-2 max-w-[50%]">
              <span className="text-lg">🌌</span>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-stone-800">Evening Block</span>
                <span className="text-[9px] text-stone-500 font-semibold uppercase">Twilight (6pm - 8pm)</span>
              </div>
            </div>
            {renderTicks(eveningTmr)}
          </div>
        </div>
      </section>

      {/* 4. Milestones Timeline Component */}
      <section className="bg-white rounded-2xl border border-stone-100 shadow-sm p-4 md:p-5 flex flex-col gap-4 mb-4">
        <div className="flex justify-between items-center">
          <span className="text-[10px] tracking-widest uppercase font-bold text-stone-400">
            MILESTONES UNLOCKED
          </span>
          <Award className="w-4 h-4 text-amber-600" />
        </div>

        <div className="flex flex-col relative pl-5 border-l border-stone-200/80 gap-5 ml-1.5 py-1">
          {/* Milestone Row 1 */}
          <div className="relative flex flex-col gap-0.5 select-none text-left">
            <div className="absolute -left-[27px] top-0 bg-amber-50 rounded-full p-0.5 border border-amber-200 text-[10px] z-10">
              ✨
            </div>
            <h4 className="text-xs font-bold text-stone-800">
              Lifetime Total Achieved
            </h4>
            <span className="text-xs text-stone-500 font-medium">
              45,200 total repetitions completed overall.
            </span>
          </div>

          {/* Milestone Row 2 */}
          <div className="relative flex flex-col gap-0.5 select-none text-left">
            <div className="absolute -left-[27px] top-0 bg-amber-50 rounded-full p-0.5 border border-amber-200 text-[10px] z-10">
              🎖️
            </div>
            <h4 className="text-xs font-bold text-stone-800">
              Milestone: "10k Club" Crossed
            </h4>
            <span className="text-xs text-stone-500 font-medium">
              Achieved and registered successfully on May 14.
            </span>
          </div>

          {/* Milestone Row 3 (Locked) */}
          <div className="relative flex flex-col gap-0.5 select-none text-left opacity-65">
            <div className="absolute -left-[27px] top-0 bg-stone-100 rounded-full p-0.5 border border-stone-300 text-[10px] z-10 grayscale">
              🔒
            </div>
            <h4 className="text-xs font-bold text-stone-400">
              Next Milestone Lock
            </h4>
            <span className="text-xs text-stone-500 font-medium">
              Reaching 50,000 total repetitions. ({Math.min(lifetimeTotal, 50000).toLocaleString()} current)
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
