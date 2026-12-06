import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

// The Clueprint's mark: a C on blueprint blue. No external font/network call — matches the
// no-network constraint used in the project opengraph-image.tsx files.
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0b2b62',
          border: '1.5px solid #a9bfe3',
          color: '#eef4ff',
          fontSize: 20,
          fontWeight: 700,
          borderRadius: 6,
        }}
      >
        C
      </div>
    ),
    { ...size }
  );
}
