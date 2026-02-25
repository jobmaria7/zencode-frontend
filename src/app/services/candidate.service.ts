import axios from 'axios';
import { Candidate } from '../types/candidate';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getCandidates = async (): Promise<Candidate[]> => {
  const response = await api.get('/candidates');
  return response.data;
};

export const createCandidate = async (
  candidate: Omit<Candidate, 'id'>
): Promise<Candidate> => {
  const response = await api.post('/candidates', candidate);
  return response.data;
};