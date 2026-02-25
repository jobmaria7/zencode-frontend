'use client';

import { CandidateForm } from '../components/CandidateForm';
import { Candidate } from '../types/candidate';
import { useRouter } from 'next/navigation'; 

const CreatePage = () => {
  const router = useRouter(); 

  const handleSuccess = (candidate: Candidate) => {
    console.log('Candidato criado:', candidate);

    //Esta linhas e redireciona automaticamente para lista
    router.push('/');
  };

  return (
    <div className="page-container">
      <CandidateForm onSuccess={handleSuccess} />
    </div>
  );
};

export default CreatePage;