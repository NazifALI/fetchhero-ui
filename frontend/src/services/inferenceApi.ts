import api from './api';
import type { InferenceModelsResponse, InferenceUsageSummary } from '../types/inference';

export async function getInferenceUsage(): Promise<InferenceUsageSummary> {
  const response = await api.get<InferenceUsageSummary>('/inference/usage');
  return response.data;
}

export async function getInferenceModels(): Promise<InferenceModelsResponse> {
  const response = await api.get<InferenceModelsResponse>('/inference/models');
  return response.data;
}
