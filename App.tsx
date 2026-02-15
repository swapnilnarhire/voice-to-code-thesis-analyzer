import React, { useState } from 'react';
import { LayoutDashboard, Mic, BookOpen, Settings, Github, FileText } from 'lucide-react';
import { ArchitectureDiagram } from './components/ArchitectureDiagram';
import { MetricsCharts } from './components/MetricsCharts';
import { Simulator } from './components/Simulator';
import { ANALYSIS_POINTS } from './constants';

function App() {
  const [activeView, setActiveView] = useState<'analysis' | 'simulator'>('analysis');

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-slate-900 text-white flex-shrink-0">
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-xl font-bold tracking-tight">Voice-to-Code</h1>
          <p className="text-xs text-slate-400 mt-1">Thesis Analysis & Prototype</p>
        </div>
        
        <nav className="p-4 space-y-2">
          <button 
            onClick={() => setActiveView('analysis')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeView === 'analysis' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span className="font-medium">Thesis Analysis</span>
          </button>
          
          <button 
             onClick={() => setActiveView('simulator')}
             className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeView === 'simulator' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
          >
            <Mic className="w-5 h-5" />
            <span className="font-medium">Live Simulator</span>
          </button>
        </nav>

        <div className="p-6 mt-auto">
            <div className="bg-slate-800 rounded-lg p-4">
                <p className="text-xs text-slate-400 font-semibold mb-2">ABOUT</p>
                <p className="text-xs text-slate-300 leading-relaxed">
                    Based on "AI-Powered Code Generation: A Voice-to-Code AI Assistant" (Feb 2026).
                </p>
            </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-10">
            <h2 className="text-xl font-semibold text-slate-800">
                {activeView === 'analysis' ? 'Full-Stack Application Analysis' : 'Interactive Prototype'}
            </h2>
            <div className="flex items-center space-x-4">
                <span className="text-xs bg-slate-100 px-3 py-1 rounded-full text-slate-600 border border-slate-200">
                    Design Science Research (DSR)
                </span>
            </div>
        </header>

        <div className="p-8">
            {activeView === 'analysis' ? (
                <div className="space-y-8 animate-fade-in">
                    
                    {/* Executive Summary Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {ANALYSIS_POINTS.map((point, i) => (
                            <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mb-4 text-blue-600">
                                    {point.icon === 'clock' && <Settings className="w-5 h-5" />}
                                    {point.icon === 'layers' && <BookOpen className="w-5 h-5" />}
                                    {point.icon === 'mic' && <Mic className="w-5 h-5" />}
                                    {point.icon === 'check' && <FileText className="w-5 h-5" />}
                                </div>
                                <h3 className="font-bold text-slate-800 mb-2">{point.title}</h3>
                                <p className="text-sm text-slate-500 leading-relaxed">{point.description}</p>
                            </div>
                        ))}
                    </div>

                    {/* Architecture */}
                    <ArchitectureDiagram />

                    {/* Metrics */}
                    <MetricsCharts />
                </div>
            ) : (
                <div className="animate-fade-in">
                    <Simulator />
                </div>
            )}
        </div>
      </main>
    </div>
  );
}

export default App;