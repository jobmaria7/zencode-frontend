import { useQuery } from '@tanstack/react-query';
import { getCandidates } from '../services/candidate.service';
import { Candidate } from '../types/candidate';

export const useCandidates = () => {
  return useQuery<Candidate[], Error>({
    queryKey: ['candidates'],
    queryFn: getCandidates,
    staleTime: 1000 * 60,
  });
};