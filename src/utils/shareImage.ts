import { toPng } from 'html-to-image';

export interface ShareExportResult {
  method: 'web-share' | 'download';
  dataUrl: string;
}

export async function exportAndSharePoster(
  node: HTMLElement,
  filename: string,
  shareTitle: string,
  shareText: string
): Promise<ShareExportResult> {
  // Ensure webfonts are settled before rendering the 1080x1920 poster
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const dataUrl = await toPng(node, {
    width: 1080,
    height: 1920,
    pixelRatio: 1,
    cacheBust: true,
    skipAutoScale: true,
    style: {
      transform: 'scale(1)',
      transformOrigin: 'top left',
      width: '1080px',
      height: '1920px',
    },
  });

  // Try native Web Share API with PNG file (iOS Safari / Android Chrome)
  try {
    if (typeof navigator !== 'undefined' && navigator.share && navigator.canShare) {
      const response = await fetch(dataUrl);
      const blob = await response.blob();
      const file = new File([blob], filename, { type: 'image/png' });
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          files: [file],
        });
        return { method: 'web-share', dataUrl };
      }
    }
  } catch (err) {
    // If user canceled native share sheet, don't force download
    if (err instanceof DOMException && err.name === 'AbortError') {
      return { method: 'web-share', dataUrl };
    }
  }

  // Graceful PNG download fallback
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  return { method: 'download', dataUrl };
}
