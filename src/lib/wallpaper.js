function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Could not load ${src}`));
    image.src = src;
  });
}

function coverDraw(ctx, image, x, y, w, h) {
  const scale = Math.max(w / image.width, h / image.height);
  const dw = image.width * scale;
  const dh = image.height * scale;
  ctx.drawImage(image, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export async function composeWallpaper({ mode, title, places, images }) {
  const width = 1080;
  const height = 1920;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, "#10182c");
  gradient.addColorStop(0.45, "#0b1220");
  gradient.addColorStop(1, "#070b14");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "#d4b06a";
  ctx.font = "600 28px Outfit, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("VERSE WALKS", width / 2, 92);

  ctx.fillStyle = "#f4efe6";
  ctx.font = "600 54px 'Cormorant Garamond', serif";
  ctx.fillText(title, width / 2, 160);

  const loaded = mode === "places" ? [] : await Promise.all(images.map(loadImage));
  const top = 210;
  const gap = 22;
  const cols = 2;
  const rows = 3;
  const cellW = (width - 72 - gap) / cols;
  const cellH = (height - top - 70 - gap * (rows - 1)) / rows;

  places.forEach((place, index) => {
    const col = index % cols;
    const row = Math.floor(index / cols);
    const x = 36 + col * (cellW + gap);
    const y = top + row * (cellH + gap);

    ctx.save();
    roundRect(ctx, x, y, cellW, cellH, 28);
    ctx.clip();

    if (mode !== "places" && loaded[index]) {
      coverDraw(ctx, loaded[index], x, y, cellW, cellH);
      if (mode === "full") {
        const shade = ctx.createLinearGradient(0, y + cellH - 160, 0, y + cellH);
        shade.addColorStop(0, "rgba(7,11,20,0)");
        shade.addColorStop(1, "rgba(7,11,20,0.88)");
        ctx.fillStyle = shade;
        ctx.fillRect(x, y, cellW, cellH);
      }
    } else {
      ctx.fillStyle = "#141e33";
      ctx.fillRect(x, y, cellW, cellH);
    }
    ctx.restore();

    ctx.strokeStyle = "rgba(212,176,106,0.45)";
    ctx.lineWidth = 2;
    roundRect(ctx, x, y, cellW, cellH, 28);
    ctx.stroke();

    if (mode !== "pictures") {
      ctx.fillStyle = "#f0d59a";
      ctx.font = "600 26px Outfit, sans-serif";
      ctx.textAlign = "center";
      const label = place.toUpperCase();
      const lines = wrapText(ctx, label, cellW - 36);
      const base = mode === "places" ? y + cellH / 2 - ((lines.length - 1) * 32) / 2 : y + cellH - 36 - (lines.length - 1) * 30;
      lines.forEach((line, lineIndex) => {
        ctx.fillText(line, x + cellW / 2, base + lineIndex * 32);
      });
      if (mode === "places") {
        ctx.fillStyle = "#d4b06a";
        ctx.font = "600 42px 'Cormorant Garamond', serif";
        ctx.fillText(String(index + 1), x + cellW / 2, y + 64);
      }
    } else {
      ctx.fillStyle = "rgba(7,11,20,0.55)";
      ctx.beginPath();
      ctx.arc(x + 36, y + 36, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#f0d59a";
      ctx.font = "600 24px Outfit, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(String(index + 1), x + 36, y + 44);
    }
  });

  return canvas;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function canvasToBlob(canvas) {
  return new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.9));
}
