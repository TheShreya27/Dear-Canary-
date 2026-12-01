import React, { useState, useEffect } from 'react';

/**
 * MotherBabyArtwork
 * - Automatically mirrors the right-hand pink half-heart onto the left-hand side
 *   so the mother and baby are embraced by a complete, symmetrical, hand-painted heart.
 * - Removes the flat background via automated border flood-fill transparency.
 * - Seamlessly syncs with the soft blush banner background.
 */
const MotherBabyArtwork = ({ className = 'w-full max-w-[560px] h-auto' }) => {
  const [imgSrc, setImgSrc] = useState('/mother-baby.jpg');

  useEffect(() => {
    let isMounted = true;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = '/mother-baby.jpg';

    img.onload = () => {
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        if (!w || !h) return;

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);

        const imgData = ctx.getImageData(0, 0, w, h);
        const data = imgData.data;

        // Sample background color from multiple outer border points
        const samplePoints = [
          [5, 5],
          [w - 6, 5],
          [Math.floor(w / 2), 5],
          [5, 15],
          [w - 6, 15],
        ];

        let sumR = 0, sumG = 0, sumB = 0;
        samplePoints.forEach(([x, y]) => {
          const idx = (y * w + x) * 4;
          sumR += data[idx];
          sumG += data[idx + 1];
          sumB += data[idx + 2];
        });

        const bgR = sumR / samplePoints.length;
        const bgG = sumG / samplePoints.length;
        const bgB = sumB / samplePoints.length;

        // 1. Flood-fill from borders to classify transparent background pixels
        const visited = new Uint8Array(w * h);
        const queue = new Int32Array(w * h * 2);
        let head = 0;
        let tail = 0;

        const pushPixel = (x, y) => {
          if (x < 0 || x >= w || y < 0 || y >= h) return;
          const pos = y * w + x;
          if (visited[pos]) return;
          visited[pos] = 1;
          queue[tail++] = x;
          queue[tail++] = y;
        };

        for (let x = 0; x < w; x++) {
          pushPixel(x, 0);
          pushPixel(x, 1);
          pushPixel(x, h - 1);
        }
        for (let y = 0; y < h; y++) {
          pushPixel(0, y);
          pushPixel(1, y);
          pushPixel(w - 1, y);
        }

        const lowerThreshold = 26;
        const upperThreshold = 42;

        while (head < tail) {
          const x = queue[head++];
          const y = queue[head++];
          const idx = (y * w + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];

          const dist = Math.sqrt(
            (r - bgR) * (r - bgR) +
            (g - bgG) * (g - bgG) +
            (b - bgB) * (b - bgB)
          );

          if (dist <= lowerThreshold) {
            data[idx + 3] = 0;
            pushPixel(x + 1, y);
            pushPixel(x - 1, y);
            pushPixel(x, y + 1);
            pushPixel(x, y - 1);
          } else if (dist < upperThreshold) {
            const alphaFactor = (dist - lowerThreshold) / (upperThreshold - lowerThreshold);
            data[idx + 3] = Math.round(data[idx + 3] * alphaFactor);
          }
        }

        // 2. Identify the right-side pink half-heart and mirror it to the left-hand side
        // The top cleft of the heart is located directly above the mother's head at ~57.5% of width
        const xCleft = Math.round(w * 0.575);

        // Copy pixel buffer so we can read original right-heart pixels cleanly
        const copyData = new Uint8ClampedArray(data);

        for (let y = 30; y < h * 0.85; y++) {
          for (let x = xCleft; x < w - 10; x++) {
            const srcIdx = (y * w + x) * 4;
            const r = copyData[srcIdx];
            const g = copyData[srcIdx + 1];
            const b = copyData[srcIdx + 2];
            const a = copyData[srcIdx + 3];

            if (a < 20) continue;

            // Check if this pixel is part of the pink heart stroke
            // Pink strokes have high red, moderate green, and high blue (pink/fuchsia/rose hues)
            const isPinkStroke = r > 200 && g < 185 && b > 140 && (r - g) > 30;

            if (isPinkStroke) {
              const dx = x - xCleft;
              const targetX = xCleft - dx;

              if (targetX >= 5 && targetX < w) {
                const targetIdx = (y * w + targetX) * 4;
                const targetAlpha = data[targetIdx + 3];

                // Only draw in transparent/background regions so we never obscure the mother's hair or face
                if (targetAlpha < 160) {
                  data[targetIdx] = r;
                  data[targetIdx + 1] = g;
                  data[targetIdx + 2] = b;
                  data[targetIdx + 3] = Math.max(targetAlpha, a);
                }
              }
            }
          }
        }

        ctx.putImageData(imgData, 0, 0);
        const dataUrl = canvas.toDataURL('image/png');
        if (isMounted) {
          setImgSrc(dataUrl);
        }
      } catch (err) {
        console.warn('Canvas mirroring fallback:', err);
      }
    };

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="relative flex items-center justify-center w-full select-none">
      <img
        src={imgSrc}
        alt="Mother and Baby with Symmetrical Heart"
        className={`${className} object-contain transition-opacity duration-300 pointer-events-none relative z-10`}
        loading="eager"
      />
    </div>
  );
};

export default MotherBabyArtwork;
