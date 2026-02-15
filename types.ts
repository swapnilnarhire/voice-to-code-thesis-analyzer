export type LLMModel = 'GPT-4' | 'CodeT5' | 'Gemini-1.5-Pro' | 'BERT-Hybrid';

export type PipelineStage = 'idle' | 'listening' | 'transcribing' | 'intent-parsing' | 'retrieving' | 'generating' | 'validating' | 'complete';

export interface EvaluationMetric {
  category: string;
  metric: string;
  value: string | number;
  improvement?: string;
}

export interface ChartData {
  name: string;
  value: number;
  group?: string;
}

export interface GeneratedFile {
  filename: string;
  language: string;
  content: string;
}