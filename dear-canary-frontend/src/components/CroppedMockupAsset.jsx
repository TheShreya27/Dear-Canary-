import React, { useRef, useEffect } from 'react';

const CroppedMockupAsset = ({ region, className, alt }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const img = new Image();
    img.src = '/mockup.jpg';
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');

      const W = img.naturalWidth;
      const H = img.naturalHeight;

      // Pixel-perfect normalized bounding boxes from the screenshot:
      let sx, sy, sw, sh;

      if (region === 'logo') {
        // Navbar Logo: bird in heart + "Dear Canary"
        sx = W * 0.223;
        sy = H * 0.172;
        sw = W * 0.082;
        sh = H * 0.048;
      } else if (region === 'banner-logo') {
        // Banner Logo: pink leaves + bird in heart + "Dear Canary"
        sx = W * 0.265;
        sy = H * 0.238;
        sw = W * 0.130;
        sh = H * 0.063;
      } else if (region === 'mother-baby') {
        // Mother & Baby with glowing heart halo & canary on branch
        sx = W * 0.525;
        sy = H * 0.234;
        sw = W * 0.252;
        sh = H * 0.273;
      } else if (region === 'banner-bg') {
        // Full Hero Banner
        sx = W * 0.218;
        sy = H * 0.225;
        sw = W * 0.564;
        sh = H * 0.285;
      }

      // Render with high-DPI supersampling for maximum sharpness
      const dpr = 2;
      canvas.width = sw * dpr;
      canvas.height = sh * dpr;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw * dpr, sh * dpr);
    };
  }, [region]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-label={alt}
      style={{ display: 'inline-block' }}
    />
  );
};

export default CroppedMockupAsset;
