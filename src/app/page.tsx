'use client';


import Link from 'next/link';
import { useCandidates } from './hooks/useCandidates';
import { CandidateCard } from './components/CandidateCard';

export default function Home() {
  const { data, isLoading, isError } = useCandidates();

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-lg p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            Lista de Candidatos
          </h1>

          <Link
            href="/create"
            className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition"
          >
            Novo Candidato
          </Link>
        </div>

        {isLoading && <p className="text-gray-500">Carregando...</p>}
        {isError && (
          <p className="text-red-600">Erro ao carregar candidatos.</p>
        )}

        <div className="space-y-4">
          {data?.map((candidate) => (
            <CandidateCard key={candidate.id} candidate={candidate} />
          ))}
        </div>

        {!isLoading && data?.length === 0 && (
          <p className="text-gray-500 mt-4">
            Nenhum candidato cadastrado ainda.
          </p>
        )}
      </div>
    </div>
  );
}