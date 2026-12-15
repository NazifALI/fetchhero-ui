import api from './api';
import type { EarlyPayload, EarlyResponse } from '../types/early';

export async function submitEarlyField(payload: EarlyPayload): Promise<EarlyResponse> {
  const { data } = await api.post<EarlyResponse>('/early/', payload);
  return data;
}
