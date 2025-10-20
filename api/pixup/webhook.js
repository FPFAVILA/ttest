import fs from 'fs';
import path from 'path';

const PAYMENTS_DIR = '/tmp/pixup-payments';

// Garante que o diretório existe
function ensurePaymentsDir() {
  if (!fs.existsSync(PAYMENTS_DIR)) {
    fs.mkdirSync(PAYMENTS_DIR, { recursive: true });
  }
}

// Salva pagamento em arquivo
function savePayment(externalId, paymentData) {
  ensurePaymentsDir();
  const filePath = path.join(PAYMENTS_DIR, `${externalId}.json`);
  fs.writeFileSync(filePath, JSON.stringify({
    ...paymentData,
    timestamp: Date.now()
  }));
}

// Busca pagamento do arquivo
function getPayment(externalId) {
  ensurePaymentsDir();
  const filePath = path.join(PAYMENTS_DIR, `${externalId}.json`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  try {
    const data = fs.readFileSync(filePath, 'utf-8');
    const payment = JSON.parse(data);

    // Remove se expirou (5 minutos)
    if (Date.now() - payment.timestamp > 5 * 60 * 1000) {
      fs.unlinkSync(filePath);
      return null;
    }

    return payment;
  } catch (err) {
    console.error('Erro ao ler pagamento:', err);
    return null;
  }
}

// Limpa arquivos antigos
function cleanOldPayments() {
  ensurePaymentsDir();
  const files = fs.readdirSync(PAYMENTS_DIR);
  const now = Date.now();

  files.forEach(file => {
    const filePath = path.join(PAYMENTS_DIR, file);
    try {
      const data = fs.readFileSync(filePath, 'utf-8');
      const payment = JSON.parse(data);

      if (now - payment.timestamp > 5 * 60 * 1000) {
        fs.unlinkSync(filePath);
      }
    } catch (err) {
      // Arquivo corrompido, remove
      fs.unlinkSync(filePath);
    }
  });
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const event = req.body.requestBody;

    console.log("Webhook Pix Up recebido:", JSON.stringify(event, null, 2));

    if (event?.status === "PAID") {
      console.log("Pagamento confirmado:", {
        transactionId: event.transactionId,
        external_id: event.external_id,
        amount: event.amount,
        dateApproval: event.dateApproval,
        payer: event.creditParty
      });

      // Salva pagamento em arquivo no /tmp
      savePayment(event.external_id, {
        amount: event.amount,
        transactionId: event.transactionId,
        status: "PAID",
        dateApproval: event.dateApproval,
        payer: event.creditParty
      });

      // Limpa arquivos antigos
      cleanOldPayments();
    }

    return res.status(200).json({ received: true });
  } catch (error) {
    console.error("Erro ao processar webhook Pix Up:", error);
    return res.status(500).json({ error: error.message });
  }
}

// Endpoint para verificar status do pagamento (polling)
export function checkPaymentStatus(externalId) {
  return getPayment(externalId);
}
