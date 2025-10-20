import { useState } from 'react';

interface PixData {
  qrcode: string;
  amount: number;
  transactionId: string;
  externalId: string; // Adiciona external_id para polling
}

interface UseFictionalPixReturn {
  loading: boolean;
  error: string | null;
  pixData: PixData | null;
  createPix: (amount: number) => Promise<PixData>;
  checkPayment: (externalId: string) => Promise<boolean>;
  reset: () => void;
}

export const useFictionalPix = (): UseFictionalPixReturn => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pixData, setPixData] = useState<PixData | null>(null);

  const createPix = async (amount: number): Promise<PixData> => {
    setLoading(true);
    setError(null);

    try {
      const externalId = `TXN${Date.now()}${Math.random().toString(36).substring(2, 9).toUpperCase()}`;

      const response = await fetch('/api/pixup/qrcode', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: amount,
          external_id: externalId
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Erro ao gerar PIX');
      }

      const responseData = await response.json();

      const data: PixData = {
        qrcode: responseData.qrcode || responseData.emvqrcps || '',
        amount: amount,
        transactionId: responseData.id || externalId,
        externalId: externalId
      };

      setPixData(data);
      setLoading(false);
      return data;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao gerar código PIX';
      setError(errorMessage);
      setLoading(false);
      throw new Error(errorMessage);
    }
  };

  // Verifica se o pagamento foi confirmado consultando diretamente a API do PixUp
  const checkPayment = async (transactionId: string): Promise<boolean> => {
    try {
      const response = await fetch(`/api/pixup/check-status?transaction_id=${transactionId}`);

      if (!response.ok) {
        return false;
      }

      const data = await response.json();
      return data.paid === true;
    } catch (err) {
      console.error('Erro ao verificar pagamento:', err);
      return false;
    }
  };

  const reset = () => {
    setPixData(null);
    setError(null);
    setLoading(false);
  };

  return {
    loading,
    error,
    pixData,
    createPix,
    checkPayment,
    reset
  };
};
