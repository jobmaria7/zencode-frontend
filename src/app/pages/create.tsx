import { CandidateForm } from '../components/CandidateForm';
import { Candidate } from '../types/candidate';

const CreatePage = () => {
  const handleSuccess = (candidate: Candidate) => {
    console.log('Candidato criado:', candidate);
  };

  return (
    <div className="page-container">
      <CandidateForm onSuccess={handleSuccess} />
    </div>
  );
};

export default CreatePage;