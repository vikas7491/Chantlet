/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Flame, RotateCw, ChevronRight } from 'lucide-react';
import { Mantra, BLEDeviceState } from '../types';

interface TodayDashboardProps {
  currentCount: number;
  dailyGoal: number;
  streak: number;
  sessionsToday: number;
  lifetimeTotal: number;
  activeMantra: Mantra;
  bleState: BLEDeviceState;
  onToggleBLE: () => void;
  onIncrementCount: () => void;
  onNavigateToLibrary: () => void;
}

export default function TodayDashboard({
  currentCount,
  dailyGoal,
  streak,
  sessionsToday,
  lifetimeTotal,
  activeMantra,
  bleState,
  onToggleBLE,
  onIncrementCount,
  onNavigateToLibrary,
}: TodayDashboardProps) {
  const [floatingParticles, setFloatingParticles] = useState<{ id: number; x: number; y: number }[]>([]);
  const [particleCounter, setParticleCounter] = useState(0);

  // Compute progress ring percentages
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const clampedProgress = Math.min(Math.max(currentCount / dailyGoal, 0), 1);
  const strokeDashoffset = circumference - clampedProgress * circumference;

  const handleCircleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Generate floating feedback particle
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setParticleCounter((prev) => prev + 1);
    const newParticle = { id: particleCounter, x, y };
    setFloatingParticles((prev) => [...prev, newParticle]);
    
    // Auto-remove particle after animation completes
    setTimeout(() => {
      setFloatingParticles((prev) => prev.filter((p) => p.id !== newParticle.id));
    }, 1000);

    onIncrementCount();
  };

  // Dynamic greeting based on current hour
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  // Humanized context or encouragement message
  const getDailyMessage = () => {
    if (currentCount === 0) return 'Take a comfortable breath, rest your hand on your bracelet, and begin when you feel called.';
    if (clampedProgress < 0.3) return 'Off to a beautiful, mindful start. Let each bead ground you in the present moment.';
    if (clampedProgress < 0.7) return 'Deep in the flow. Feel the smooth surface of each bead and the rhythm of your breath.';
    if (clampedProgress < 1) return 'Nearing your daily focus threshold. You are practicing with wonderful, steady devotion.';
    return 'Splendid! You have fulfilled your focus benchmark today. Sit a moment in this warm, resonant silence.';
  };

  return (
    <div className="w-full max-w-md mx-auto flex flex-col gap-6 md:p-2">
      {/* 1. Header Section */}
      <header className="flex justify-between items-center w-full px-1">
        <div className="flex flex-col">
          <span className="text-[10px] tracking-widest uppercase font-semibold text-stone-400">
            Welcome Back
          </span>
          <h2 className="text-xl font-display font-semibold text-stone-800">
            {getGreeting()}
          </h2>
        </div>

        {/* Dynamic BLE Connectivity Badge */}
        <button
          onClick={onToggleBLE}
          id="btn-ble-status"
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-300 ${
            bleState.isConnected
              ? 'bg-emerald-50 border-emerald-100/80 text-emerald-700 shadow-sm shadow-emerald-100/50 hover:bg-emerald-100/50'
              : 'bg-rose-50 border-rose-100/80 text-rose-700 shadow-sm shadow-rose-100/50 hover:bg-rose-100/50'
          }`}
          title="Click to simulate device connection/disconnection"
        >
          <span
            className={`w-2 h-2 rounded-full ${
              bleState.isConnected ? 'bg-emerald-500 animate-pulse' : 'bg-rose-400'
            }`}
          />
          {bleState.isConnected ? 'Chantlet Connected' : 'Disconnected'}
        </button>
      </header>

      {/* 2. Visual Centerpiece: Progress Ring */}
      <section className="flex flex-col items-center justify-center w-full my-1 relative">
        {/* Help label */}
        <span className="text-[10px] uppercase tracking-wider text-stone-400 mb-2">
          Click Inside the Ring to Simulate a Chanting Bead Roll
        </span>

        <div
          id="progress-ring-container"
          onClick={handleCircleClick}
          className="relative w-64 h-64 flex items-center justify-center cursor-pointer select-none group"
        >
          {/* Ripple Wave Background on hover */}
          <div className="absolute inset-4 rounded-full bg-white border border-stone-100/80 shadow-md transition-all duration-500 group-hover:scale-102 group-active:scale-98 group-hover:shadow-[0_8px_30px_rgb(217,119,6,0.06)]" />

          {/* SVG Ring Renderer */}
          <svg className="w-56 h-56 transform -rotate-90 absolute z-10 pointer-events-none">
            {/* Background Track Ring */}
            <circle
              cx="112"
              cy="112"
              r={radius}
              className="stroke-stone-100"
              strokeWidth="10"
              fill="transparent"
            />
            {/* Active Sweeping Ring with Dynamic Percentage */}
            <circle
              cx="112"
              cy="112"
              r={radius}
              className="stroke-amber-600 transition-all duration-700 cubic-bezier(0.1, 0.8, 0.2, 1)"
              strokeWidth="10"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
            />
          </svg>

          {/* Central Floating Text Stack */}
          <div className="relative z-20 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-[12px] font-semibold tracking-widest text-stone-400">
              CURRENT
            </span>
            <span className="text-5xl font-display font-extrabold text-stone-800 tracking-tight my-1.5 transition-all duration-300">
              {currentCount.toLocaleString()}
            </span>
            <div className="w-12 h-[1.5px] bg-stone-200" />
            <span className="text-13px font-medium text-stone-500 mt-2">
              of {dailyGoal.toLocaleString()} goal
            </span>
          </div>

          {/* Floating count particles (+1 indicators) */}
          {floatingParticles.map((particle) => (
            <span
              key={particle.id}
              className="absolute text-amber-600 font-display font-bold text-lg pointer-events-none select-none z-30 animate-out fade-out slide-out-to-top duration-1000"
              style={{
                left: particle.x,
                top: particle.y - 20,
                transform: 'translate(-50%, -50%)',
                animation: 'driftUpAndOut 0.8s ease-out forwards',
              }}
            >
              +1
            </span>
          ))}
        </div>

        {/* Custom CSS for visual feedback transitions */}
        <style>{`
          @keyframes driftUpAndOut {
            0% {
              opacity: 1;
              transform: translate(-50%, -50%) scale(1) translateY(0);
            }
            100% {
              opacity: 0;
              transform: translate(-50%, -50%) scale(1.4) translateY(-50px);
            }
          }
        `}</style>

        {/* Encouraging copy line */}
        <p className="text-sm leading-relaxed text-stone-500 text-center max-w-xs mt-3 px-2 font-medium">
          {getDailyMessage()}
        </p>

        {/* Tap assistant button for mobile accessibility */}
        <button
          onClick={() => {
            const fakeEvent = {
              currentTarget: document.getElementById('progress-ring-container') || { getBoundingClientRect: () => ({ left: 0, top: 0 }) },
              clientX: window.innerWidth / 2,
              clientY: window.innerHeight / 2 - 50,
            } as unknown as React.MouseEvent<HTMLDivElement>;
            handleCircleClick(fakeEvent);
          }}
          className="mt-4 px-4 py-1.5 text-xs font-semibold tracking-wider text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-100 rounded-full transition-all flex items-center gap-1 shadow-sm active:scale-95"
        >
          <span>Tap to Record Roll</span>
          <span className="text-[10px] opacity-70">(or tap ring above)</span>
        </button>
      </section>

      {/* 3. Active Mantra Card */}
      <section
        id="active-mantra-card"
        onClick={onNavigateToLibrary}
        className="w-full bg-white rounded-2xl border border-stone-100 shadow-sm p-5 cursor-pointer hover:shadow-md transition-all duration-300"
      >
        <div className="flex justify-between items-center mb-3">
          <span className="text-[10px] tracking-widest uppercase font-bold text-amber-600">
            ACTIVE MANTRA
          </span>
          <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-amber-600 transition-colors" />
        </div>
        <div className="flex flex-col gap-1">
          <h3 className="text-xl md:text-2xl font-display font-semibold text-stone-800">
            {activeMantra.name}
          </h3>
          <p className="text-sm text-stone-500 italic mt-1 font-medium">
            {activeMantra.translation}
          </p>
        </div>
      </section>

      {/* 4. Quick Stats Grid */}
      <section className="grid grid-cols-3 gap-3 w-full">
        {/* Streak card */}
        <div className="bg-white rounded-xl border border-stone-100 shadow-sm p-4 flex flex-col items-center justify-center text-center transition-all hover:scale-102">
          <div className="text-xl mb-1.5" aria-hidden="true">🔥</div>
          <span className="text-base font-bold text-stone-800 leading-tight">
            {streak} Days
          </span>
          <span className="text-[9px] font-semibold tracking-widest text-stone-400 uppercase mt-1">
            Current Streak
          </span>
        </div>

        {/* Sessions completed today card */}
        <div className="bg-white rounded-xl border border-stone-100 shadow-sm p-4 flex flex-col items-center justify-center text-center transition-all hover:scale-102">
          <div className="text-xl mb-1.5 text-amber-600" aria-hidden="true">
            <RotateCw className="w-5 h-5 text-amber-600 animate-spin-slow" style={{ animationDuration: '8s' }} />
          </div>
          <span className="text-base font-bold text-stone-800 leading-tight">
            {sessionsToday} {sessionsToday === 1 ? 'Session' : 'Sessions'}
          </span>
          <span className="text-[9px] font-semibold tracking-widest text-stone-400 uppercase mt-1">
            Completed Today
          </span>
        </div>

        {/* Lifetime counts card */}
        <div className="bg-white rounded-xl border border-stone-100 shadow-sm p-4 flex flex-col items-center justify-center text-center transition-all hover:scale-102">
          <div className="text-xl mb-1.5" aria-hidden="true">
            <Sparkles className="w-5 h-5 text-amber-500" />
          </div>
          <span className="text-base font-bold text-stone-800 leading-tight">
            {(lifetimeTotal / 1000).toFixed(1)}k
          </span>
          <span className="text-[9px] font-semibold tracking-widest text-stone-400 uppercase mt-1">
            Lifetime Total
          </span>
        </div>
      </section>
    </div>
  );
}
