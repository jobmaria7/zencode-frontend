import { useState } from 'react';
import { createCandidate } from '../services/candidate.service';
import { Candidate } from '../types/candidate';

interface Props {
  onSuccess?: (candidate: Candidate) => void;
}

export const CandidateForm: React.FC<Props> = ({ onSuccess }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      setError('Nome e email são obrigatórios!');
      setSuccess('');
      return;
    }

    try {
      const newCandidate = await createCandidate({ name, email, phone });
      setSuccess(`Candidato "${newCandidate.name}" criado com sucesso!`);
      setError('');
      setName('');
      setEmail('');
      setPhone('');

      if (onSuccess) onSuccess(newCandidate);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Erro ao criar candidato');
      setSuccess('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <h2 className="form-title">Cadastrar Novo Candidato</h2>

      {error && <div className="form-error">{error}</div>}
      {success && <div className="form-success">{success}</div>}

      <label className="form-label">Nome *</label>
      <input
        className="form-input"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label className="form-label">Email *</label>
      <input
        className="form-input"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <label className="form-label">Telefone</label>
      <input
        className="form-input"
        type="text"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <button type="submit" className="form-button">
        Cadastrar
      </button>
    </form>
  );
};