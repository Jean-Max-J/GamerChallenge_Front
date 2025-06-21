import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { authVerifyAccount } from '../services/auth.service';

export default function VerifyAccount() {
  const { token } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) return;

    const verifyAccount = async () => {
      try {
        const response = await authVerifyAccount(token);
        console.log(response);
        if (response.status === 200) {
          toast.success(response.message);
          navigate('/se-connecter');
          return;
        } else {
          toast.error(response.message, { theme: 'colored' });
        }
      } catch (error) {
        console.error(error);
        toast.error('Une erreur est survenue', { theme: 'colored' });
      }
    };
    verifyAccount();
  }, [token, navigate]);

  return (
    <div className="flex items-center justify-center h-screen">
      <p className="text-xl">Activation du compte en cours...</p>
    </div>
  );
}
