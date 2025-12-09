// /api/youtube.js
import fetch from 'node-fetch';

export default async function handler(req, res) {
  const { plataforma, url, format } = req.body;

  if (plataforma !== 'youtube') return res.status(400).json({ error: 'Only YouTube supported' });
  if (!url) return res.status(400).json({ error: 'URL required' });
  if (!['mp3', 'mp4'].includes(format)) return res.status(400).json({ error: 'Format must be mp3 or mp4' });

  const match = url.match(/v=([a-zA-Z0-9_-]{11})/);
  const videoID = match ? match[1] : null;
  if (!videoID) return res.status(400).json({ error: 'Invalid YouTube URL' });

  try {
    const apiUrl = `https://youtube-mp36.p.rapidapi.com/dl?id=${videoID}`;

    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'x-rapidapi-host': 'youtube-mp36.p.rapidapi.com',
        'x-rapidapi-key': '50a565f8f1mshe71cae560e82785p121672jsn45c8b17ec3b5'
      }
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`API responded ${response.status}: ${errText}`);
    }

    const data = await response.json();

    // A API retorna link direto no campo 'link' para MP3 ou MP4
    const downloadLink = data.link;
    if (!downloadLink) return res.status(404).json({ error: 'Download link not found' });

    res.status(200).json({
      title: data.title || videoID,
      url: downloadLink,
      format: format
    });

  } catch (err) {
    console.error('Erro ao buscar API youtube-mp36:', err);
    res.status(500).json({ error: 'Failed to fetch video', details: err.message });
  }
}
