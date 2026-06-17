/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Bluetooth, Sparkles, CheckCircle2 } from 'lucide-react';

interface OnboardingCalibrationProps {
  onCalibrationComplete: () => void;
  bleConnected: boolean;
  onConnectBLE: () => void;
}

export default function OnboardingCalibration({
  onCalibrationComplete,
  bleConnected,
  onConnectBLE,
}: OnboardingCalibrationProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [rubCount, setRubCount] = useState<number>(0);
  const [isPulsing, setIsPulsing] = useState<boolean>(false);
  const [calibrationSuccess, setCalibrationSuccess] = useState<boolean>(false);

  // Trigger fake automatic counts when they are on step 2, to simulate BLE stream
  // or they can click to count manually! We give them an elegant "Simulate Bead Roll (+1)"
  // button that lets them interact directly with it.
  const handleSimulateRub = () => {
    if (rubCount >= 20 || calibrationSuccess) return;

    // Trigger visual pulse of 192px circle
    setIsPulsing(true);
    const nextCount = rubCount + 1;
    setRubCount(nextCount);

    // Bouncing animation reset after 250ms
    setTimeout(() => {
      setIsPulsing(false);
    }, 250);

    if (nextCount === 20) {
      setCalibrationSuccess(true);
    }
  };

  // Auto-calibrate sequence if BLE is connected or user wants a "Fast Calibration" experience
  const handleAutoCalibrate = () => {
    if (calibrationSuccess) return;
    
    setRubCount(0);
    setCalibrationSuccess(false);

    let count = 0;
    const interval = setInterval(() => {
      if (count < 20) {
        count += 1;
        setRubCount(count);
        setIsPulsing(true);
        setTimeout(() => setIsPulsing(false), 200);
      } else {
        clearInterval(interval);
        setCalibrationSuccess(true);
      }
    }, 180);
  };

  return (
    <div className="w-full max-w-md mx-auto flex flex-col min-h-[580px] justify-between p-2">
      {step === 1 ? (
        /* STEP 1: PHYSICAL PLACEMENT GUIDE */
        <div className="flex flex-col flex-grow justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col items-center text-center mt-2">
              <span className="text-[10px] tracking-widest uppercase font-bold text-amber-600">
                STEP 1 OF 2
              </span>
              <h2 className="text-2xl font-display font-bold text-stone-800 mt-1">
                Position Your Chantlet
              </h2>
              <p className="text-sm text-stone-500 leading-relaxed max-w-xs mt-3 font-medium">
                Slide the bracelet onto your wrist. Ensure the smart bead sits near the inside of your wrist, right where your thumb and index finger naturally pass each other when you count.
              </p>
            </div>

            {/* Central Asset Container (Massive stone-100 with Hand Line-art) */}
            <div className="w-full bg-stone-100/90 rounded-2xl border border-stone-200/40 p-6 flex flex-col items-center justify-center relative min-h-[240px] overflow-hidden group">
              {/* Abstract decorative circles to elevate UI depth */}
              <div className="absolute w-44 h-44 rounded-full border border-stone-200/50 absolute z-0 scale-95 group-hover:scale-105 transition-all duration-700" />
              <div className="absolute w-60 h-60 rounded-full border border-stone-200/30 absolute z-0 scale-95 group-hover:scale-105 transition-all duration-700" />

              {/* Minimalist Line-Art Vector illustration of hand wearing single-bead bracelet */}
              <svg
                viewBox="0 0 200 180"
                className="w-48 h-40 relative z-10 transition-transform duration-500 group-hover:scale-102"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Hand outline */}
                <path
                  d="M50 140 C55 120, 65 105, 75 90 C85 75, 82 50, 85 30 C86 25, 92 25, 93 30 C95 50, 92 70, 96 85 C100 70, 102 45, 106 20 C107 15, 113 15, 114 20 C116 45, 112 70, 115 85 C119 75, 122 55, 127 35 C128 30, 134 30, 135 35 C136 55, 131 75, 129 95 C133 90, 138 78, 143 65 C145 60, 151 64, 149 70 C141 95, 128 115, 115 130 C105 140, 95 155, 80 160"
                  stroke="#57534E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                
                {/* Thumb outline */}
                <path
                  d="M60 120 C50 110, 30 100, 25 85 C23 80, 28 75, 34 78 C42 82, 54 90, 62 100"
                  stroke="#57534E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Bracelet Band */}
                <path
                  d="M55 135 C65 140, 90 145, 118 132"
                  stroke="#A8A29E"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray="1 8"
                />

                {/* Smart Tracking Bead Concept Callout */}
                <circle
                  cx="68"
                  cy="137"
                  r="7"
                  fill="#D97706"
                  className="animate-pulse"
                />
                <circle
                  cx="68"
                  cy="137"
                  r="11"
                  stroke="#D97706"
                  strokeWidth="1.5"
                  strokeDasharray="4 2"
                  className="animate-spin"
                  style={{ animationDuration: '6s' }}
                />

                {/* Rub Interaction Arc Indicator */}
                <path
                  d="M28 70 C35 55, 55 54, 76 65"
                  stroke="#D97706"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="3 3"
                />
                <polygon points="76,65 70,61 74,68" fill="#D97706" />

                {/* Label anchor target lines */}
                <circle cx="68" cy="137" r="2" fill="#D97706" />
              </svg>

              <div className="absolute bottom-3 left-0 right-0 text-center px-4">
                <span className="text-[11px] font-semibold text-amber-700 bg-amber-50 border border-amber-100 rounded-full py-0.5 px-3 select-none">
                  Smart Bead placed at safe inner-wrist locus
                </span>
              </div>
            </div>

            {/* Smart Hardware Detection Warning */}
            <div className="bg-amber-50/50 border border-amber-100/50 rounded-xl p-3.5 flex items-start gap-2.5 text-left mt-2">
              <span className="text-lg">💡</span>
              <p className="text-xs text-stone-600 leading-normal font-medium">
                When you rub the wooden beads, your smart sensor registers your unique muscle twitch vector. This keeps accuracy high and avoids miscounts from writing, eating, or walking.
              </p>
            </div>
          </div>

          {/* Action button at bottom */}
          <div className="w-full pt-4">
            <button
              onClick={() => setStep(2)}
              id="btn-confirm-step1"
              className="w-full bg-stone-800 hover:bg-stone-900 active:scale-99 text-white font-medium py-4 px-6 rounded-xl transition-all shadow-md text-base text-center"
            >
              I'm Ready, Let's Calibrate
            </button>
          </div>
        </div>
      ) : (
        /* STEP 2: ACTIVE MOTION CAPTURE UI */
        <div className="flex flex-col flex-grow justify-between gap-6">
          <div className="flex flex-col items-center">
            <div className="flex flex-col items-center text-center mt-2 w-full">
              <button
                onClick={() => setStep(1)}
                className="text-xs font-semibold text-stone-500 hover:text-stone-700 self-start mb-2 flex items-center gap-1 bg-stone-100 py-1 px-2.5 rounded-full"
              >
                ← Back
              </button>
              <span className="text-[10px] tracking-widest uppercase font-bold text-amber-600">
                STEP 2 OF 2
              </span>
              <h2 className="text-2xl font-display font-bold text-stone-800 mt-1">
                Establish Your Rhythm
              </h2>
              <p className="text-sm text-stone-500 leading-relaxed max-w-xs mt-3 font-medium">
                Perform 20 continuous japam counts at your natural pace. Rub your thumb against your index finger just like you normally do.
              </p>
            </div>

            {/* The Pulse Circle Container (192px/12rem diameter) */}
            <div className="my-8 flex flex-col items-center justify-center relative">
              {/* Outer listening glow wave */}
              <div
                className={`absolute w-56 h-56 rounded-full border border-amber-100/45 transition-all duration-500 ${
                  !calibrationSuccess ? 'animate-listening-glow' : 'opacity-0'
                }`}
              />

              {/* Central 192px / 12rem circular indicator with conditional shadow */}
              <div
                id="pulse-calibration-circle"
                onClick={handleSimulateRub}
                className={`w-48 h-48 rounded-full bg-white flex flex-col items-center justify-center cursor-pointer select-none border transition-all duration-200 relative z-10 ${
                  isPulsing
                    ? 'scale-115 border-amber-500 shadow-[0_12px_40px_rgba(217,119,6,0.18)]'
                    : 'scale-100 border-stone-100/90 shadow-md hover:shadow-lg'
                }`}
                title="Tap directly to trigger physical bead slide calibration"
              >
                <div className="flex flex-col items-center justify-center text-center pointer-events-none">
                  <span className="text-[10px] font-bold text-stone-400 tracking-widest">
                    PROGRESS
                  </span>
                  <span className="text-4xl font-display font-black text-stone-800 my-1">
                    {rubCount} / 20
                  </span>
                  <span className="text-[10px] font-semibold text-stone-400 uppercase tracking-widest">
                    of 20 rubs
                  </span>
                </div>

                {/* Click target indicator */}
                {!calibrationSuccess && rubCount === 0 && (
                  <div className="absolute inset-x-2 bottom-4 text-center pointer-events-none">
                    <span className="text-[9px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-100/50 animate-bounce block">
                      Tap Circle to Simulate Rub
                    </span>
                  </div>
                )}
              </div>

              {/* Status Message Line below the circle */}
              <div className="h-6 mt-6 text-center">
                {!calibrationSuccess ? (
                  <p className="text-xs text-stone-500 font-medium tracking-wide animate-soft-pulse flex items-center justify-center gap-1.5">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                    ✨ Listening for your movement signature...
                  </p>
                ) : (
                  <p className="text-xs text-emerald-600 font-bold tracking-wide flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    ✅ Calibration successfully saved!
                  </p>
                )}
              </div>
            </div>

            {/* Quick action helper buttons to simulate easily */}
            {!calibrationSuccess && (
              <div className="flex gap-2.5 justify-center w-full mt-1.5">
                <button
                  onClick={handleSimulateRub}
                  className="px-4 py-2 bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-100 text-xs font-semibold rounded-lg flex items-center gap-1.5 shadow-sm active:scale-95 transition-all"
                >
                  ➕ Simulated Rub (+1)
                </button>
                <button
                  onClick={handleAutoCalibrate}
                  className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-600 border border-stone-200 text-xs font-semibold rounded-lg flex items-center gap-1.5 shadow-sm active:scale-95 transition-all"
                >
                  ⚡ Auto-Calibrate (Fast-Forward)
                </button>
              </div>
            )}
          </div>

          {/* Action button at bottom */}
          <div className="w-full pt-4">
            <button
              onClick={onCalibrationComplete}
              disabled={!calibrationSuccess}
              id="btn-complete-calibration"
              className={`w-full font-medium py-4 px-6 rounded-xl transition-all shadow-md text-base text-center ${
                calibrationSuccess
                  ? 'bg-amber-600 hover:bg-amber-700 active:scale-99 text-white font-semibold cursor-pointer'
                  : 'bg-stone-300 text-stone-500 cursor-not-allowed opacity-75'
              }`}
            >
              {calibrationSuccess ? 'Go to Dashboard' : 'Calibrating...'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
