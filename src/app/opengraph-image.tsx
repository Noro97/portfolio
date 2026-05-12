import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Maya Okafor — Independent product & motion designer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: '#1a1612',
          color: '#f5efe6',
          fontFamily: 'Inter, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 22, opacity: 0.7 }}>
          <span style={{ width: 16, height: 16, background: '#12d3ad', borderRadius: 999 }} />
          <span>maya.studio · Brooklyn, NY</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 96, lineHeight: 1, letterSpacing: -2 }}>
            Senior product
          </div>
          <div style={{ fontSize: 96, lineHeight: 1, letterSpacing: -2 }}>
            designer for{' '}
            <span style={{ color: '#12d3ad', fontStyle: 'italic' }}>ambitious teams.</span>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 20, opacity: 0.6 }}>
          <span>Available — May 2026</span>
          <span>Portfolio · Vol. 04</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
