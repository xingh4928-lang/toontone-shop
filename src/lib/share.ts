'use client';

export type ShareResult = {
  score: number;
  streak: number;
  characterName: string;
  date?: string;
};

function getToday(): string {
  return new Date().toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export async function shareResult(
  score: number,
  streak: number,
  characterName: string
): Promise<void> {
  if (typeof window === 'undefined') return;

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const width = 1200;
  const height = 630;
  canvas.width = width * 2;
  canvas.height = height * 2;
  ctx.scale(2, 2);

  ctx.fillStyle = '#FFFBF5';
  ctx.fillRect(0, 0, width, height);

  const gradient = ctx.createLinearGradient(0, 0, width, 0);
  gradient.addColorStop(0, '#F97316');
  gradient.addColorStop(0.5, '#FBBF24');
  gradient.addColorStop(1, '#22C55E');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, 16);

  ctx.fillStyle = '#1F2937';
  ctx.font = 'bold 64px Fredoka, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Toon Tone', width / 2, 120);

  ctx.fillStyle = '#6B7280';
  ctx.font = '32px Space Mono, monospace';
  ctx.fillText('Daily Character Challenge', width / 2, 175);

  ctx.fillStyle = '#1F2937';
  ctx.font = 'bold 40px Fredoka, Arial, sans-serif';
  ctx.fillText(characterName, width / 2, 260);

  ctx.font = 'bold 160px Fredoka, Arial, sans-serif';
  ctx.fillStyle = score >= 90 ? '#22C55E' : score >= 70 ? '#FBBF24' : score >= 50 ? '#F97316' : '#EF4444';
  ctx.fillText(String(score), width / 2, 420);

  ctx.fillStyle = '#1F2937';
  ctx.font = '40px Space Mono, monospace';
  ctx.fillText('/100', width / 2 + 120, 380);

  ctx.fillStyle = '#F97316';
  ctx.font = 'bold 40px Space Mono, monospace';
  ctx.fillText('🔥 Streak: ' + streak, width / 2, 500);

  ctx.fillStyle = '#9CA3AF';
  ctx.font = '24px Space Mono, monospace';
  ctx.fillText(getToday(), width / 2, 575);

  ctx.fillStyle = '#9CA3AF';
  ctx.font = '24px Space Mono, monospace';
  ctx.fillText(window.location.origin, width / 2, 610);

  const dataUrl = canvas.toDataURL('image/png');

  try {
    const response = await fetch(dataUrl);
    const blob = await response.blob();
    const file = new File([blob], 'toon-tone-result.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({
        title: 'Toon Tone',
        text: 'I scored ' + score + '/100 on Toon Tone ' + characterName + '! 🔥 Streak: ' + streak,
        files: [file],
      });
      return;
    }
  } catch (err) {
    // Fallback to download
  }

  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = 'toon-tone-result.png';
  link.click();
}
