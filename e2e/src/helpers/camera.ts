import { readFileSync } from 'node:fs';
import type { Page } from '@playwright/test';

// Feed real QR pixels to html5-qrcode. Only the camera hardware is simulated.
export async function simulateCamera(page: Page, allowed: boolean) {
  const png = allowed ? readFileSync('src/fixtures/o1.png').toString('base64') : '';
  await page.evaluate(async data => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 480;
    const ctx = canvas.getContext('2d')!;
    if (data) {
      const image = new Image();
      image.src = 'data:image/png;base64,' + data;
      await image.decode();
      ctx.fillStyle = 'white';
      ctx.fillRect(0, 0, 480, 480);
      ctx.drawImage(image, 124, 124);
    }
    navigator.mediaDevices.getUserMedia = async () => {
      if (!data) throw new DOMException('Permission denied', 'NotAllowedError');
      const stream = canvas.captureStream(10);
      const timer = setInterval(() => {
        if (stream.active) ctx.fillRect(0, 0, 1, 1);
        else clearInterval(timer);
      }, 100);
      return stream;
    };
  }, png);
}
