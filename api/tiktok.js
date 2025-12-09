// Endpoint para download de vídeo do TikTok usando TikWM API

export default async function handlerTiktok(req, res) {
   const { url, format } = req.body;

  if (!url) {
    return res.status(400).json({ error: "URL do vídeo não foi enviada." });
  }

  try {
    const apiUrl = `https://www.tikwm.com/api/?url=${encodeURIComponent(url)}`;
    const response = await fetch(apiUrl);
    const json = await response.json();

    // Loga no console o que o TikWM devolveu (para debug)
    console.log("🔍 TikWM response:", JSON.stringify(json, null, 2));

    if (!json || !json.data) {
      return res.status(400).json({ error: "TikWM não retornou dados válidos." });
    }
    const data = json.data;

    // Detecta melhor campo disponível para o formato
    let videoUrl;
    if (format === "mp3") {
  videoUrl =
    data.music ||                      
    data.music_info?.play ||          
    data.music_info?.url ||
    null;
} else {
  videoUrl =
    data.play ||
    data.play_addr ||
    data.wmplay ||
    data.download_url ||
    null;
}

    if (!videoUrl) {
      return res.status(400).json({
        error: "Nenhum link de download encontrado.",
        debug: {
          format,
          camposDisponiveis: Object.keys(data.music || {}),
        },
      });
    }

    res.json({
      author: data.author?.unique_id || "Desconhecido",
      title: data.title || "Sem título",
      cover: data.cover || data.dynamic_cover,
      videoUrl,
    });
  } catch (err) {
    console.error("❌ Erro ao obter dados do TikWM:", err);
    res.status(500).json({ error: "Erro interno ao processar o vídeo." });
  }
}
