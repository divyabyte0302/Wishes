import { getEditionById } from '../data/wishes';
import { CustomWish, SharedWishPayload, WishCategory } from '../types/wishes';

const STORAGE_KEY = 'dear_2027_saved_wishes_v1';

export function loadSavedWishes(): CustomWish[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function persistSavedWishes(wishes: CustomWish[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function encodeSharedWish(payload: SharedWishPayload): string {
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeSharedWish(token: string): SharedWishPayload | null {
  try {
    let base64 = token.replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4 !== 0) {
      base64 += '=';
    }
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json);
    if (
      typeof parsed?.to === 'string' &&
      typeof parsed?.from === 'string' &&
      typeof parsed?.headline === 'string' &&
      typeof parsed?.message === 'string'
    ) {
      return {
        to: parsed.to.slice(0, 80),
        from: parsed.from.slice(0, 80),
        headline: parsed.headline.slice(0, 120),
        message: parsed.message.slice(0, 600),
        signOff: typeof parsed.signOff === 'string' ? parsed.signOff.slice(0, 80) : 'With all my love',
        editionId: getEditionById(parsed.editionId).id,
        category: Object.values(WishCategory).includes(parsed.category)
          ? parsed.category
          : WishCategory.HEARTFELT,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function buildShareUrl(payload: SharedWishPayload): string {
  const url = new URL(window.location.href);
  url.hash = '';
  url.searchParams.set('wish', encodeSharedWish(payload));
  return url.toString();
}

export function formatShortDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return 'Dec 31, 2026';
  }
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function downloadWishCardPng(wish: SharedWishPayload): Promise<boolean> {
  const width = 1200;
  const height = 1500;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  const edition = getEditionById(wish.editionId);

  // Base fill
  ctx.fillStyle = edition.isLight ? '#F4EFE6' : '#0B0D12';
  ctx.fillRect(0, 0, width, height);

  // Draw background photography if present
  if (edition.image) {
    const img = await loadImage(edition.image);
    if (img) {
      const scale = Math.max(width / img.width, height / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const dx = (width - drawW) / 2;
      const dy = (height - drawH) / 2;
      ctx.drawImage(img, dx, dy, drawW, drawH);

      // Editorial contrast scrim
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, 'rgba(9, 11, 16, 0.56)');
      grad.addColorStop(0.42, 'rgba(9, 11, 16, 0.66)');
      grad.addColorStop(1, 'rgba(9, 11, 16, 0.94)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    }
  } else {
    const paperGrad = ctx.createLinearGradient(0, 0, width, height);
    paperGrad.addColorStop(0, '#FAF6EF');
    paperGrad.addColorStop(1, '#ECE3D3');
    ctx.fillStyle = paperGrad;
    ctx.fillRect(0, 0, width, height);
  }

  // Wait briefly for web fonts if available
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  // Outer editorial hairline frame
  ctx.strokeStyle = edition.borderHex;
  ctx.lineWidth = 2;
  ctx.strokeRect(56, 56, width - 112, height - 112);

  // Subtle corner flourish lines
  ctx.strokeStyle = edition.accentHex;
  ctx.lineWidth = 1.5;
  const corner = 28;
  const m = 72;
  // Top-left
  ctx.beginPath();
  ctx.moveTo(m, m + corner);
  ctx.lineTo(m, m);
  ctx.lineTo(m + corner, m);
  ctx.stroke();
  // Bottom-right
  ctx.beginPath();
  ctx.moveTo(width - m - corner, height - m);
  ctx.lineTo(width - m, height - m);
  ctx.lineTo(width - m, height - m - corner);
  ctx.stroke();

  const cx = width / 2;
  ctx.textAlign = 'center';

  // Top quiet kicker
  ctx.fillStyle = edition.accentHex;
  ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`Happy New Year 2027  ·  ${wish.category}`, cx, 168);

  // Year mark
  ctx.fillStyle = edition.mutedHex;
  ctx.font = 'italic 400 32px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`For ${wish.to || 'My Dear Friend'}`, cx, 260);

  // Divider rule
  ctx.strokeStyle = edition.borderHex;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx - 72, 305);
  ctx.lineTo(cx + 72, 305);
  ctx.stroke();

  // Display headline
  ctx.fillStyle = edition.textHex;
  ctx.font = '600 72px "Cormorant Garamond", Georgia, serif';
  const headlineLines = wrapCanvasText(ctx, wish.headline || 'Wishing you a bright 2027', width - 260);
  let y = 415;
  for (const line of headlineLines.slice(0, 3)) {
    ctx.fillText(line, cx, y);
    y += 82;
  }

  // Body wish message
  y += 58;
  ctx.fillStyle = edition.isLight ? '#2E2923' : '#EAE4D9';
  ctx.font = '400 32px "Plus Jakarta Sans", sans-serif';
  const msgLines = wrapCanvasText(ctx, wish.message, width - 280);
  for (const line of msgLines.slice(0, 10)) {
    ctx.fillText(line, cx, y);
    y += 52;
  }

  // Sign-off footer
  const signY = Math.max(y + 90, 1185);
  ctx.fillStyle = edition.mutedHex;
  ctx.font = 'italic 400 30px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(wish.signOff || 'With all my love', cx, signY);

  ctx.fillStyle = edition.accentHex;
  ctx.font = '600 46px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(wish.from || 'A Friend', cx, signY + 62);

  // Brand footer line
  ctx.fillStyle = edition.mutedHex;
  ctx.font = '400 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Dear 2027', cx, height - 108);

  const safeName = (wish.to || 'friend').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 24);
  const link = document.createElement('a');
  link.download = `dear-2027-${safeName || 'wish'}.png`;
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return true;
}
