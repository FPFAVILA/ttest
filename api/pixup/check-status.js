export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { transaction_id } = req.query;

    if (!transaction_id) {
      return res.status(400).json({ error: "transaction_id é obrigatório" });
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || `https://${req.headers.host}`;
    const apiUrl = process.env.PIXUP_API_URL;

    // Obter token de autenticação
    const tokenResponse = await fetch(`${baseUrl}/api/pixup/token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      }
    });

    const tokenData = await tokenResponse.json();

    if (!tokenData.access_token) {
      return res.status(400).json({
        error: "Falha ao gerar token Pix Up",
        details: tokenData
      });
    }

    // Consultar status da transação na API PixUp
    const response = await fetch(`${apiUrl}/pix/qrcode/${transaction_id}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${tokenData.access_token}`,
        "Content-Type": "application/json"
      }
    });

    if (!response.ok) {
      // Se não encontrou ou erro, retornar como não pago
      return res.status(200).json({ paid: false });
    }

    const data = await response.json();

    // Verificar se status é PAID
    const isPaid = data.status === "PAID";

    return res.status(200).json({
      paid: isPaid,
      status: data.status,
      amount: data.amount,
      transactionId: data.id,
      dateApproval: data.dateApproval
    });
  } catch (error) {
    console.error("Erro ao verificar status:", error);
    // Em caso de erro, retornar como não pago para não quebrar o fluxo
    return res.status(200).json({ paid: false, error: error.message });
  }
}
