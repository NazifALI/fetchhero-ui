import { useQuery } from '@tanstack/react-query';
import { getInferenceModels, getInferenceUsage } from '../services/inferenceApi';

export function useInferenceUsage() {
  return useQuery({
    queryKey: ['inference', 'usage'],
    queryFn: getInferenceUsage,
  });
}

export function useInferenceModels() {
  return useQuery({
    queryKey: ['inference', 'models'],
    queryFn: getInferenceModels,
    staleTime: 60 * 60 * 1000,
  });
}
