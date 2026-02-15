import React, { useState, useEffect } from 'react';
import { Mic, Square, Loader2, Play, Check, AlertCircle, FileText, Database, Layout, CheckCircle, FileCode } from 'lucide-react';
import { LLMModel, PipelineStage, GeneratedFile } from '../types';
import { SAMPLE_GENERATED_CODE } from '../constants';

export const Simulator: React.FC = () => {
  const [selectedModel, setSelectedModel] = useState<LLMModel>('GPT-4');
  const [pipelineStage, setPipelineStage] = useState<PipelineStage>('idle');
  const [transcript, setTranscript] = useState<string>('');
  const [logs, setLogs] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<string>('User.java');

  // Simulate the process
  const startSimulation = () => {
    setPipelineStage('listening');
    setLogs(['Initializing audio stream...']);
    setTranscript('');
    
    // Simulate Speaking
    setTimeout(() => {
      setPipelineStage('transcribing');
      setTranscript("Create a User entity with email and password fields, a Spring Boot controller for registration, and a React Material UI form.");
      addLog("ASR: Audio captured (WAV format)");
    }, 2000);

    // Simulate ASR Processing
    setTimeout(() => {
        addLog("ASR: Transcribed with high confidence (0.94)");
        setPipelineStage('intent-parsing');
    }, 3500);

    // Simulate NLU
    setTimeout(() => {
        addLog(`NLU: Detected Intent: CREATE_CRUD`);
        addLog(`NLU: Extracted Entities: [User, email, password]`);
        addLog(`NLU: Frameworks: [Spring Boot, React/MUI]`);
        setPipelineStage('retrieving');
    }, 5000);

    // Simulate RAG
    setTimeout(() => {
        addLog("RAG: Retrieved 3 templates (Entity, Controller, Form)");
        addLog("RAG: Embeddings similarity score: 0.88");
        setPipelineStage('generating');
    }, 6500);

    // Simulate LLM Generation
    setTimeout(() => {
        addLog(`LLM: Generating code using ${selectedModel}...`);
        setPipelineStage('validating');
    }, 8500);

    // Simulate Validation
    setTimeout(() => {
        addLog("AST: Parsing Java... Valid.");
        addLog("Compiler: Maven build... Success.");
        setPipelineStage('complete');
        addLog("Process Complete: 4 files generated.");
    }, 10500);
  };

  const addLog = (msg: string) => {
    setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  const resetSimulator = () => {
    setPipelineStage('idle');
    setTranscript('');
    setLogs([]);
  };

  const renderCodeViewer = () => {
    const file = SAMPLE_GENERATED_CODE.find(f => f.filename === activeTab);
    return (
        <div className="bg-slate-900 rounded-lg overflow-hidden mt-4 border border-slate-700">
            <div className="flex bg-slate-800 border-b border-slate-700 overflow-x-auto">
                {SAMPLE_GENERATED_CODE.map(f => (
                    <button
                        key={f.filename}
                        onClick={() => setActiveTab(f.filename)}
                        className={`px-4 py-2 text-xs font-mono border-r border-slate-700 ${activeTab === f.filename ? 'bg-slate-900 text-blue-400' : 'text-slate-400 hover:text-slate-200'}`}
                    >
                        {f.filename}
                    </button>
                ))}
            </div>
            <div className="p-4 overflow-auto max-h-96">
                <pre className="text-xs font-mono text-slate-300">
                    {file?.content}
                </pre>
            </div>
        </div>
    );
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      
      {/* Control Panel */}
      <div className="xl:col-span-1 space-y-6">
        
        {/* Input Card */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Voice Input Configuration</h3>
            
            <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                    Select AI Model (Required)
                </label>
                <select 
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value as LLMModel)}
                    disabled={pipelineStage !== 'idle' && pipelineStage !== 'complete'}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                    <option value="GPT-4">GPT-4 (Recommended in Thesis)</option>
                    <option value="CodeT5">CodeT5 (Open Source)</option>
                    <option value="Gemini-1.5-Pro">Gemini 1.5 Pro</option>
                    <option value="BERT-Hybrid">BERT Hybrid (NLU Only)</option>
                </select>
                <p className="text-xs text-slate-500 mt-1">
                    Selects the generative engine for the synthesis layer (Chapter 4.5.2).
                </p>
            </div>

            <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-slate-300 rounded-lg bg-slate-50">
                {pipelineStage === 'idle' || pipelineStage === 'complete' ? (
                    <button 
                        onClick={startSimulation}
                        className="flex flex-col items-center group"
                    >
                        <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center shadow-lg group-hover:bg-blue-700 transition-all mb-3">
                            <Mic className="text-white w-8 h-8" />
                        </div>
                        <span className="text-sm font-medium text-slate-700">Tap to Speak Command</span>
                        <span className="text-xs text-slate-400 text-center px-4 mt-2">
                            "Create a User entity with email and password..."
                        </span>
                    </button>
                ) : (
                     <div className="flex flex-col items-center">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center animate-pulse mb-3">
                            <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                                {pipelineStage === 'listening' ? <Mic className="text-white w-6 h-6" /> : <Loader2 className="text-white w-6 h-6 animate-spin" />}
                            </div>
                        </div>
                        <span className="text-sm font-medium text-slate-700 capitalize">
                            {pipelineStage === 'listening' ? 'Listening...' : 'Processing...'}
                        </span>
                    </div>
                )}
            </div>
        </div>

        {/* Pipeline Progress */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h3 className="text-sm font-bold text-slate-800 mb-4 uppercase tracking-wide">Pipeline Status</h3>
            <div className="space-y-4">
                {[
                    { id: 'transcribing', label: 'ASR Transcription' },
                    { id: 'intent-parsing', label: 'NLU Intent Classification' },
                    { id: 'retrieving', label: 'RAG Template Retrieval' },
                    { id: 'generating', label: 'Code Synthesis' },
                    { id: 'validating', label: 'AST Validation & Compile' }
                ].map((step, idx) => {
                    const isActive = pipelineStage === step.id;
                    // very rough logic for "past" stages based on order in array vs simulated state
                    // simple boolean checks for the simulator demo
                    const isComplete = pipelineStage === 'complete' || 
                        (['transcribing', 'intent-parsing', 'retrieving', 'generating', 'validating'].indexOf(pipelineStage) > idx);

                    return (
                        <div key={step.id} className="flex items-center">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs mr-3 border ${
                                isComplete ? 'bg-green-100 border-green-500 text-green-700' : 
                                isActive ? 'bg-blue-100 border-blue-500 text-blue-700 animate-pulse' : 
                                'bg-slate-50 border-slate-200 text-slate-300'
                            }`}>
                                {isComplete ? <Check className="w-3 h-3" /> : (idx + 1)}
                            </div>
                            <span className={`text-sm ${isActive || isComplete ? 'text-slate-800 font-medium' : 'text-slate-400'}`}>
                                {step.label}
                            </span>
                        </div>
                    )
                })}
            </div>
            
            <div className="mt-4 p-3 bg-slate-900 rounded text-xs font-mono text-green-400 h-32 overflow-y-auto">
                {logs.length === 0 ? <span className="text-slate-600">// System logs will appear here...</span> : logs.map((log, i) => (
                    <div key={i}>{log}</div>
                ))}
            </div>
        </div>

      </div>

      {/* Output Panel */}
      <div className="xl:col-span-2 space-y-6">
        
        {/* Transcription Display */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 min-h-[100px] flex flex-col justify-center">
            <span className="text-xs text-slate-400 font-semibold uppercase mb-2">Live Transcript</span>
            <p className="text-lg text-slate-700 font-medium">
                {transcript || <span className="text-slate-300 italic">Waiting for voice input...</span>}
            </p>
            {transcript && (
                <div className="mt-2 flex gap-2">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">Intent: CREATE_CRUD</span>
                    <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">Entity: User</span>
                </div>
            )}
        </div>

        {/* Code Output */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-auto">
             <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-bold text-slate-800">Generated Artefacts</h3>
                {pipelineStage === 'complete' && (
                    <span className="flex items-center text-xs font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-200">
                        <CheckCircle className="w-3 h-3 mr-1" /> Compilation Successful
                    </span>
                )}
             </div>
             
             {pipelineStage === 'complete' ? renderCodeViewer() : (
                 <div className="h-64 flex flex-col items-center justify-center bg-slate-50 rounded-lg border border-dashed border-slate-300">
                     <FileCode className="w-12 h-12 text-slate-300 mb-3" />
                     <p className="text-sm text-slate-500">Generated code files will appear here.</p>
                 </div>
             )}
        </div>

      </div>
    </div>
  );
};
