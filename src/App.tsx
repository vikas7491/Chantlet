/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Compass,
  Sliders,
  BookOpen,
  BarChart3,
  Wifi,
  Sparkles,
  RefreshCw,
  X,
  Plus
} from 'lucide-react';

import { Mantra, PracticeDay, BLEDeviceState, Milestone } from './types';
import { INITIAL_MANTRAS } from './data/initialMantras';

// Components
import TodayDashboard from './components/TodayDashboard';
import OnboardingCalibration from './components/OnboardingCalibration';
import MantraLibrary from './components/MantraLibrary';
import InsightsTrends from './components/InsightsTrends';

export default function App() {
  // --- Core Persistent State ---
  const [activeTab, setActiveTab] = useState<'today' | 'calibration' | 'library' | 'insights'>('today');
  const [mantras, setMantras] = useState<Mantra[]>(() => {
    const saved = localStorage.getItem('chantlet__mantras');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_MANTRAS;
      }
    }
    return INITIAL_MANTRAS;
  });

  const [activeMantraId, setActiveMantraId] = useState<string>(() => {
    const saved = localStorage.getItem('chantlet__active_mantra_id');
    return saved || 'om-namah-shivaya';
  });

  const [currentCount, setCurrentCount] = useState<number>(() => {
    const saved = localStorage.getItem('chantlet__current_count');
    return saved ? parseInt(saved, 10) : 540; // Default count per user spec
  });

  const [dailyGoal, setDailyGoal] = useState<number>(1008);
  const [streak, setStreak] = useState<number>(12);
  const [sessionsToday, setSessionsToday] = useState<number>(2);

  const [bleState, setBLEState] = useState<BLEDeviceState>({
    isConnected: true,
    deviceName: 'Chantlet Ring v1',
    batteryLevel: 88,
  });

  // Offline syncing notifications simulation
  const [syncToast, setSyncToast] = useState<{
    visible: boolean;
    message: string;
    progress: number;
    subtext: string;
  }>({
    visible: false,
    message: '',
    progress: 0,
    subtext: '',
  });

  // Simulated offline cached counts stored on the "bracelet"
  const [smartBraceletOfflineCounts, setSmartBraceletOfflineCounts] = useState<number>(216);

  // Weekly counts for Practice Journal (Mon to Sun)
  const [weeklyData, setWeeklyData] = useState<PracticeDay[]>(() => {
    const saved = localStorage.getItem('chantlet__weekly_data');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return [
      { dayName: 'Mon', count: 1008 },
      { dayName: 'Tue', count: 1080 },
      { dayName: 'Wed', count: 648 },
      { dayName: 'Thu', count: 1200 },
      { dayName: 'Fri', count: 1008 },
      { dayName: 'Sat', count: 432 },
      { dayName: 'Sun', count: 540 }, // matches current Dashboard count
    ];
  });

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('chantlet__mantras', JSON.stringify(mantras));
  }, [mantras]);

  useEffect(() => {
    localStorage.setItem('chantlet__active_mantra_id', activeMantraId);
  }, [activeMantraId]);

  useEffect(() => {
    localStorage.setItem('chantlet__current_count', currentCount.toString());
    // Keep Sunday count in weeklyData synced with currentCount
    setWeeklyData((prev) =>
      prev.map((d) => (d.dayName === 'Sun' ? { ...d, count: currentCount } : d))
    );
  }, [currentCount]);

  useEffect(() => {
    localStorage.setItem('chantlet__weekly_data', JSON.stringify(weeklyData));
  }, [weeklyData]);

  // Find active mantra object
  const activeMantra = mantras.find((m) => m.id === activeMantraId) || mantras[0];

  // Dynamic calculations
  const totalMantraRepetitionsSum = mantras.reduce((acc, m) => acc + m.repetitions, 0) + (currentCount - 540);
  const lifetimeTotal = Math.max(45200, totalMantraRepetitionsSum);

  // --- Actions ---

  // Handle manual / virtual click increment on today dashboard
  const handleIncrement = () => {
    const nextCount = currentCount + 1;
    setCurrentCount(nextCount);

    // Update active mantra's repetitions counter on double rhythm
    setMantras((prev) =>
      prev.map((m) =>
        m.id === activeMantraId ? { ...m, repetitions: m.repetitions + 1 } : m
      )
    );

    // Trigger complete session thresholds
    // Every multiple of 108 increases completed session count today!
    if (nextCount > 0 && nextCount % 108 === 0) {
      setSessionsToday((prev) => prev + 1);
      triggerToast('☀️ Japa cycle complete! 108 counts logged as 1 mindful session.', 50, 'Sacred count parsed.');
    }
  };

  // Create toast alerts
  const triggerToast = (msg: string, initialProgress = 100, subt = 'Updated locally') => {
    setSyncToast({
      visible: true,
      message: msg,
      progress: initialProgress,
      subtext: subt,
    });
    if (initialProgress === 100) {
      setTimeout(() => {
        setSyncToast((prev) => ({ ...prev, visible: false }));
      }, 4000);
    }
  };

  // Toggle Bluetooth connectivity and simulate background offline counts sync
  const handleToggleBLE = () => {
    const nextState = !bleState.isConnected;
    setBLEState((prev) => ({ ...prev, isConnected: nextState }));

    if (nextState) {
      // Connect -> Sync hardware data asynchronously as per requirements
      let progress = 0;
      setSyncToast({
        visible: true,
        message: `📥 Syncing offline repetitions from physical Chantlet...`,
        progress: 0,
        subtext: 'Performing cryptographic handshake',
      });

      const interval = setInterval(() => {
        progress += 20;
        setSyncToast((prev) => ({
          ...prev,
          progress,
          subtext: `${progress}% parsed`,
        }));

        if (progress >= 100) {
          clearInterval(interval);
          
          // Apply accumulated counts offline (simulating 108 repetitions synced)
          const syncedAmount = smartBraceletOfflineCounts;
          setCurrentCount((c) => c + syncedAmount);
          setSmartBraceletOfflineCounts(0); // clear bracelet cache

          // Distribute count to active mantra
          setMantras((prev) =>
            prev.map((m) =>
              m.id === activeMantraId
                ? { ...m, repetitions: m.repetitions + syncedAmount }
                : m
            )
          );

          setSyncToast({
            visible: true,
            message: `✨ Successfully synced +${syncedAmount} counts from device memory!`,
            progress: 100,
            subtext: 'Your practicing history is up to date local-first',
          });

          setTimeout(() => {
            setSyncToast((prev) => ({ ...prev, visible: false }));
          }, 3500);
        }
      }, 500);
    } else {
      // Disconnected
      setSmartBraceletOfflineCounts(prev => prev > 0 ? prev : 108); // reload dummy offline cache
      triggerToast('📡 Bluetooth disconnected. Chantlet will securely record your cycles offline.', 100, 'Offline logger enabled.');
    }
  };

  // Handle active mantra selection in library screen
  const handleSelectMantra = (mantra: Mantra) => {
    setActiveMantraId(mantra.id);
    triggerToast(`✨ Focus shifted to "${mantra.name}" successfully.`, 100, 'Your active target updated');
    setActiveTab('today'); // transition back to Home Today screen
  };

  // Create new Custom Mantra
  const handleAddCustomMantra = (
    name: string,
    translation: string,
    category: 'SHAIVA' | 'VAISHNAVA' | 'CUSTOM'
  ) => {
    const newM = {
      id: `custom-${Date.now()}`,
      name,
      translation: `“${translation}”`,
      category,
      repetitions: 0,
      isCustom: true,
    };
    setMantras((prev) => [...prev, newM]);
    triggerToast(`🕉️ Custom formulation "${name}" saved to secure memory.`, 100, 'Added to LOCAL');
  };

  // Delete Custom Mantra
  const handleDeleteCustomMantra = (id: string) => {
    if (id === activeMantraId) {
      // Switch to default SHAIVA first
      setActiveMantraId('om-namah-shivaya');
    }
    setMantras((prev) => prev.filter((m) => m.id !== id));
    triggerToast('🗑️ Custom mantra deleted successfully.', 100, 'Removed from device');
  };

  // Quick seed simulation inputs (for testers to reset or add lots of counts)
  const handleIncreaseGoalCountDirectly = (amount: number) => {
    setCurrentCount((c) => Math.max(0, c + amount));
    setMantras((prev) =>
      prev.map((m) =>
        m.id === activeMantraId
          ? { ...m, repetitions: Math.max(0, m.repetitions + amount) }
          : m
      )
    );
  };

  return (
    <div className="min-h-screen bg-stone-100/90 text-stone-800 flex flex-col justify-start md:py-8 px-4 font-sans selection:bg-amber-100 selection:text-amber-800 antialiased overflow-x-hidden">
      {/* Background organic blurs */}
      <div className="absolute top-20 left-10 md:left-[20%] w-72 h-72 rounded-full bg-amber-200/10 blur-3xl pointer-events-none select-none" />
      <div className="absolute bottom-20 right-10 md:right-[20%] w-80 h-80 rounded-full bg-stone-200/40 blur-3xl pointer-events-none select-none" />

      {/* Main product wrapper container mimicking a premium device centered on the web stage */}
      <main className="w-full max-w-md mx-auto bg-[#F5F5F4] rounded-[2rem] border border-stone-200/40 shadow-[0_20px_50px_rgba(41,37,36,0.1)] overflow-hidden relative flex flex-col min-h-[740px] md:h-[812px] bg-sacred-bg">
        {/* Subtle physical device notch cover for premium device staging look */}
        <div className="hidden md:flex justify-between items-center px-8 pt-3 pb-1 select-none pointer-events-none text-[11px] font-bold text-stone-400 font-mono tracking-tight bg-[#F5F5F4]">
          <span>09:41 🌅</span>
          <div className="w-28 h-5 bg-[#ECEAE6] rounded-full mx-auto shadow-inner flex items-center justify-center border border-stone-100/80">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-600/80 mr-1 animate-pulse" />
            <span className="text-[8px] tracking-widest text-stone-400/90 scale-90">CHANTLET</span>
          </div>
          <span>100% 🔋</span>
        </div>

        {/* Dynamic Sync Toast alert container */}
        {syncToast.visible && (
          <div className="absolute top-4 inset-x-4 z-50 bg-stone-900 text-stone-50 p-3.5 rounded-xl border border-stone-800 shadow-xl flex flex-col gap-2.5 animate-in slide-in-from-top-12 duration-300">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <span className="flex h-3 w-3 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                  </span>
                </div>
                <p className="text-xs font-semibold leading-normal text-left">{syncToast.message}</p>
              </div>
              <button
                onClick={() => setSyncToast((prev) => ({ ...prev, visible: false }))}
                className="text-stone-400 hover:text-white p-0.5 rounded-lg transition-colors"
                id="btn-close-toast"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            
            {/* Progress loading metric */}
            {syncToast.progress < 100 && (
              <div className="w-full flex flex-col gap-1.5">
                <div className="w-full h-1 bg-stone-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-600 rounded-full transition-all duration-300"
                    style={{ width: `${syncToast.progress}%` }}
                  />
                </div>
                <div className="flex justify-between text-[9px] text-stone-400 uppercase font-semibold tracking-wider">
                  <span>{syncToast.subtext}</span>
                  <span>{syncToast.progress}% synced</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Scrollable View Area representing each active component selection */}
        <section className="flex-grow p-5 overflow-y-auto pb-24 relative select-none">
          {activeTab === 'today' && (
            <TodayDashboard
              currentCount={currentCount}
              dailyGoal={dailyGoal}
              streak={streak}
              sessionsToday={sessionsToday}
              lifetimeTotal={lifetimeTotal}
              activeMantra={activeMantra}
              bleState={bleState}
              onToggleBLE={handleToggleBLE}
              onIncrementCount={handleIncrement}
              onNavigateToLibrary={() => setActiveTab('library')}
            />
          )}

          {activeTab === 'calibration' && (
            <OnboardingCalibration
              onCalibrationComplete={() => {
                triggerToast('💫 Calibration successfully saved to Chantlet profile!', 100, 'Movement vectors updated');
                setActiveTab('today');
              }}
              bleConnected={bleState.isConnected}
              onConnectBLE={handleToggleBLE}
            />
          )}

          {activeTab === 'library' && (
            <MantraLibrary
              mantras={mantras}
              activeMantra={activeMantra}
              onSelectMantra={handleSelectMantra}
              onAddCustomMantra={handleAddCustomMantra}
              onDeleteCustomMantra={handleDeleteCustomMantra}
            />
          )}

          {activeTab === 'insights' && (
            <InsightsTrends
              weeklyData={weeklyData}
              dailyGoal={dailyGoal}
              lifetimeTotal={lifetimeTotal}
            />
          )}
        </section>

        {/* Floating Quick Simulator adjustment drawer controls inside App - highly neat! */}
        <div className="absolute bottom-20 px-4 left-0 right-0 z-30 pointer-events-none flex justify-center">
          <div className="pointer-events-auto bg-stone-900 border border-stone-800 text-stone-400 py-1.5 px-3.5 rounded-full flex items-center gap-3 shadow-md text-[10.5px] max-w-sm">
            <span className="font-mono text-stone-500 font-semibold uppercase">Sim Tool:</span>
            <button
              onClick={() => handleIncreaseGoalCountDirectly(108)}
              className="text-stone-300 hover:text-white font-bold transition-all px-1.5 active:scale-95"
              id="btn-sim-add-108"
            >
              +108 Reps
            </button>
            <div className="w-[1px] h-3.5 bg-stone-800" />
            <button
              onClick={() => handleIncreaseGoalCountDirectly(-108)}
              className="text-stone-300 hover:text-stone-400 transition-all px-1.5 active:scale-95"
              id="btn-sim-sub-108"
            >
              -108
            </button>
            <div className="w-[1px] h-3.5 bg-stone-800" />
            <button
              onClick={() => {
                setCurrentCount(0);
                triggerToast('🔄 Mock daily progress tracker zeroed for demonstration.', 100, 'Counter cleared');
              }}
              className="text-stone-400 hover:text-rose-400 transition-all font-semibold active:scale-95"
              id="btn-sim-reset"
            >
              Reset Today
            </button>
          </div>
        </div>

        {/* Navigation bottom controller menu (Bar containing the 4 primary active tabs) */}
        <nav className="absolute bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-stone-100 p-3 flex justify-around items-center z-40 rounded-b-[2rem] shadow-lg">
          {/* Tab Button: TODAY */}
          <button
            onClick={() => setActiveTab('today')}
            id="nav-tab-today"
            className={`flex flex-col items-center justify-center gap-1 py-1 px-3.5 rounded-xl transition-all duration-300 ${
              activeTab === 'today' ? 'text-amber-600 scale-102' : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <Compass className="w-5.5 h-5.5" />
            <span className="text-[10px] font-bold uppercase tracking-wide">Today</span>
          </button>

          {/* Tab Button: CALIBRATION */}
          <button
            onClick={() => setActiveTab('calibration')}
            id="nav-tab-calibration"
            className={`flex flex-col items-center justify-center gap-1 py-1 px-3.5 rounded-xl transition-all duration-300 ${
              activeTab === 'calibration' ? 'text-amber-600 scale-102' : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <Sliders className="w-5.5 h-5.5" />
            <span className="text-[10px] font-bold uppercase tracking-wide">Calibrate</span>
          </button>

          {/* Tab Button: MANTRA LIBRARY */}
          <button
            onClick={() => setActiveTab('library')}
            id="nav-tab-library"
            className={`flex flex-col items-center justify-center gap-1 py-1 px-3.5 rounded-xl transition-all duration-300 ${
              activeTab === 'library' ? 'text-amber-600 scale-102' : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <BookOpen className="w-5.5 h-5.5" />
            <span className="text-[10px] font-bold uppercase tracking-wide">Library</span>
          </button>

          {/* Tab Button: PRACTICE JOURNAL */}
          <button
            onClick={() => setActiveTab('insights')}
            id="nav-tab-insights"
            className={`flex flex-col items-center justify-center gap-1 py-1 px-3.5 rounded-xl transition-all duration-300 ${
              activeTab === 'insights' ? 'text-amber-600 scale-102' : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <BarChart3 className="w-5.5 h-5.5" />
            <span className="text-[10px] font-bold uppercase tracking-wide">Journal</span>
          </button>
        </nav>
      </main>

      {/* Humble context line below the staged device screen */}
      <footer className="mt-4 text-center text-[11px] font-semibold text-stone-500 max-w-sm mx-auto leading-normal select-none pointer-events-none">
        Chantlet Companion App • Staging Environment<br />
        Designed in warm #F5F5F4 sacred minimalist theme framework.
      </footer>
    </div>
  );
}
