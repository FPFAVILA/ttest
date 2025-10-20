// Importa o mapa de pagamentos do webhook
import { checkPaymentStatus } from './webhook.js';

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { external_id } = req.query;

    if (!external_id) {
      return res.status(400).json({ error: "external_id é obrigatório" });
    }

    const payment = checkPaymentStatus(external_id);

    if (payment) {
      return res.status(200).json({
        paid: true,
        amount: payment.amount,
        transactionId: payment.transactionId,
        dateApproval: payment.dateApproval
      });
    }

    return res.status(200).json({ paid: false });
  } catch (error) {
    console.error("Erro ao verificar pagamento:", error);
    return res.status(500).json({ error: error.message });
  }
}
