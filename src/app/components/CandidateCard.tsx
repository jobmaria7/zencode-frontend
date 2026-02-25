import { Candidate } from '../types/candidate';

interface Props {
  candidate: Candidate;
}

export const CandidateCard: React.FC<Props> = ({ candidate }) => {
  return (
    <div className="border p-4 rounded shadow mb-2">
      <h2 className="font-bold">{candidate.name}</h2>
      <p>Email: {candidate.email}</p>
      <p>Phone: {candidate.phone || '-'}</p>
    </div>
  );
};