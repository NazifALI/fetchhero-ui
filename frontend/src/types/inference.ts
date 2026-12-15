export type InferenceModelHint = 'simple' | 'complex';

export interface InferenceUsageSummary {
  period_start: string;
  period_end: string;
  total_requests: number;
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
  estimated_requests: number;
  estimated_tokens: number;
  quota_tokens: number;
  remaining_tokens: number;
  requests_per_minute_limit: number;
}

export interface InferenceModelInfo {
  id: InferenceModelHint;
  display_name: string;
  capability_note: string;
}

export interface InferenceModelsResponse {
  models: InferenceModelInfo[];
  default_model: InferenceModelHint;
}

export interface InferenceLimitErrorPayload {
  error: string;
  message: string;
  quota_tokens?: number;
  used_tokens?: number;
  period_start?: string;
  period_end?: string;
  requests_per_minute?: number;
}
