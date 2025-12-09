import fetch from "node-fetch";

export async function scrapperIG(req,res){
  console.log(req.body)
    const { url } = req.body

    console.log(url)

    const formData = new URLSearchParams();
    formData.append("action", "idw_download");
    formData.append("nonce", "79bd82d53f");
    formData.append("url", url);

    const response = await fetch("https://snapinsta.com.br/wp-admin/admin-ajax.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      "Referer": "https://snapinsta.com.br/",
      "X-Requested-With": "XMLHttpRequest"
    },
    body: formData.toString()
    });

    const html = await response.text();

    // 👀 Mostra o trecho contendo '.mp4' para debug
    if (!html.includes(".mp4")) {
      console.log("⚠️ Nenhum '.mp4' detectado na resposta. Conteúdo parcial:");
      console.log(html.slice(0, 1000)); // Mostra os primeiros 1000 caracteres
    } else {
    // 🧩 Regex mais tolerante — busca QUALQUER .mp4 completo
      const matches = [...html.matchAll(/https[^"']+\.mp4[^"']*/g)];

    if (matches.length > 0) {
      const last = matches[matches.length - 1][0];
      const clean = decodeURIComponent(
      last
        .replace(/&amp;/g, "&")
        .replace(/&#038;/g, "&")
        .replace(/\\\//g, "/")
        .replace("https://snapinsta.com.br/wp-admin/admin-ajax.php?action=idw_dl&url=","")
        
    );
      console.log("🎬 Link MP4 encontrado:\n", clean);
      res.json({url:clean});
      console.log(url)
    } else {
      console.log("❌ Nenhum link MP4 encontrado mesmo após busca ampla.");
    }
    }

}



