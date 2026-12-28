import { readFile } from 'node:fs/promises';
import satori from 'satori';
import sharp from 'sharp';

const font = (weight: 700 | 800) =>
  readFile(`node_modules/@fontsource/schibsted-grotesk/files/schibsted-grotesk-latin-${weight}-normal.woff2`);

const box = (style: Record<string, unknown>, children?: unknown) => ({
  type: 'div',
  props: { style: { display: 'flex', ...style }, children },
});

/** A 1200 by 630 image: the title in the site's type, with the line and its dot. */
export async function shareImage(title: string, siteName: string) {
  const fontSize = title.length > 70 ? 72 : title.length > 45 ? 84 : 100;
  const svg = await satori(
    box({ width: 1200, height: 630, background: '#F0F3EF', color: '#11201B', fontFamily: 'Schibsted Grotesk' }, [
      box({ position: 'absolute', left: 83, top: 104, width: 4, height: 526, background: '#0F5A47' }),
      box({
        position: 'absolute', left: 68, top: 88, width: 34, height: 34,
        border: '4px solid #0F5A47', borderRadius: 17, background: '#F0F3EF',
      }),
      box({ flexDirection: 'column', justifyContent: 'space-between', width: '100%', padding: '68px 80px 64px 152px' }, [
        box({ fontSize, fontWeight: 800, lineHeight: 1.04, letterSpacing: '-0.045em', textWrap: 'balance' }, title),
        box({ fontSize: 34, fontWeight: 700, letterSpacing: '-0.02em', color: '#0F5A47' }, siteName),
      ]),
    ]) as Parameters<typeof satori>[0],
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Schibsted Grotesk', data: await font(700), weight: 700 },
        { name: 'Schibsted Grotesk', data: await font(800), weight: 800 },
      ],
    }
  );
  return new Uint8Array(await sharp(Buffer.from(svg)).png().toBuffer());
}
