import React from 'react';
import { Mic, Cpu, Database, FileCode, CheckCircle, ArrowRight } from 'lucide-react';

export const ArchitectureDiagram: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <h3 className="text-lg font-bold text-slate-800 mb-6">System Architecture (DSR Artifact)</h3>
      
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 relative">
        {/* Step 1: Voice Input */}
        <div className="flex flex-col items-center p-4 bg-blue-50 rounded-lg border border-blue-100 w-full md:w-1/5 h-32 justify-center">
          <Mic className="w-8 h-8 text-blue-600 mb-2" />
          <span className="font-semibold text-sm text-center">Voice Capture</span>
          <span className="text-xs text-slate-500 text-center">(React + MUI)</span>
        </div>

        <ArrowRight className="text-slate-300 hidden md:block" />

        {/* Step 2: AI Core */}
        <div className="flex flex-col items-center p-4 bg-purple-50 rounded-lg border border-purple-100 w-full md:w-1/5 h-32 justify-center">
          <Cpu className="w-8 h-8 text-purple-600 mb-2" />
          <span className="font-semibold text-sm text-center">AI Core</span>
          <span className="text-xs text-slate-500 text-center">ASR (Whisper) + NLU (BERT)</span>
        </div>

        <ArrowRight className="text-slate-300 hidden md:block" />

        {/* Step 3: RAG & Gen */}
        <div className="flex flex-col items-center p-4 bg-indigo-50 rounded-lg border border-indigo-100 w-full md:w-1/5 h-32 justify-center">
          <Database className="w-8 h-8 text-indigo-600 mb-2" />
          <span className="font-semibold text-sm text-center">RAG Engine</span>
          <span className="text-xs text-slate-500 text-center">Template Retrieval + LLM</span>
        </div>

        <ArrowRight className="text-slate-300 hidden md:block" />

        {/* Step 4: Validation */}
        <div className="flex flex-col items-center p-4 bg-amber-50 rounded-lg border border-amber-100 w-full md:w-1/5 h-32 justify-center">
          <CheckCircle className="w-8 h-8 text-amber-600 mb-2" />
          <span className="font-semibold text-sm text-center">Validation</span>
          <span className="text-xs text-slate-500 text-center">AST Parsing + Compile</span>
        </div>

        <ArrowRight className="text-slate-300 hidden md:block" />

        {/* Step 5: Output */}
        <div className="flex flex-col items-center p-4 bg-emerald-50 rounded-lg border border-emerald-100 w-full md:w-1/5 h-32 justify-center">
          <FileCode className="w-8 h-8 text-emerald-600 mb-2" />
          <span className="font-semibold text-sm text-center">Full Stack Code</span>
          <span className="text-xs text-slate-500 text-center">Spring Boot / React / SQL</span>
        </div>
      </div>
      
      <div className="mt-6 text-sm text-slate-600 italic border-t pt-4">
        "A modular, Dockerised microservice system... integrating ASR, NLU, and RAG-based synthesis with a deterministic validation loop." - Chapter 4
      </div>
    </div>
  );
};