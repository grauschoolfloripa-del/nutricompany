# Vídeos do site (Google Flow)

Substitua estes arquivos pelos vídeos finais gerados no Google Flow.
Mantenha os mesmos nomes de arquivo para não precisar mexer no código.

| Arquivo         | Onde aparece                         | Ideia do vídeo                                                                 |
| --------------- | ------------------------------------ | ------------------------------------------------------------------------------ |
| `hero.mp4`      | Seção HERO (fundo fullscreen)        | Câmera saindo do mar/energia em direção aos suplementos — abertura cinematográfica. |
| `whey.mp4`      | Seção DESTAQUE WHEY (vídeo pinned)   | Pote de whey girando em estúdio, luz dramática, partículas de pó.               |
| `creatina.mp4`  | Seção DESTAQUE CREATINA (vídeo pinned) | Pó de creatina explodindo em câmera lenta, fundo escuro, neon.                 |

## Dicas de exportação
- Formato: **MP4 (H.264)**, sem áudio (o site toca em mudo).
- Resolução: 1080p ou 1440p. Duração 5–12s em loop suave.
- Peso ideal: **< 4 MB** cada (comprima em https://www.freeconvert.com/video-compressor ou com `ffmpeg`).
- Posters (primeiro frame) opcionais em `public/img/`:
  `hero-poster.jpg`, `whey-poster.jpg`, `creatina-poster.jpg`.

Gerar poster do primeiro frame com ffmpeg:

```bash
ffmpeg -i hero.mp4 -vframes 1 -q:v 2 ../img/hero-poster.jpg
```
