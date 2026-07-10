import { ImageResponse } from 'next/og';

export const alt = 'Gomi Guide | 多言語ゴミ分別ガイド';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #f0fdf4 0%, #d1fae5 60%, #a7f3d0 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 96, lineHeight: 1, marginBottom: 24 }}>♻️</div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: '#15803d',
            marginBottom: 16,
            letterSpacing: '-1px',
          }}
        >
          Gomi Guide
        </div>
        <div style={{ fontSize: 32, color: '#374151', marginBottom: 8 }}>
          多言語ゴミ分別ガイド
        </div>
        <div style={{ fontSize: 24, color: '#6b7280' }}>
          Multilingual Garbage Sorting Guide for Japan
        </div>
        <div
          style={{
            marginTop: 40,
            display: 'flex',
            gap: 16,
          }}
        >
          {['渋谷区', '新宿区', '豊島区', '江戸川区', '大阪市'].map((ward) => (
            <div
              key={ward}
              style={{
                background: '#dcfce7',
                color: '#166534',
                padding: '6px 16px',
                borderRadius: 24,
                fontSize: 20,
                fontWeight: 500,
              }}
            >
              {ward}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
