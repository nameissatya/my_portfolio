import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Venkata Satyanarayana Agravarapu — Full-Stack Software Engineer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '72px 84px',
          background: 'linear-gradient(135deg, #060b18 0%, #0b1426 55%, #0e1e3a 100%)',
          color: '#f8fafc',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: '0.16em',
            color: '#38bdf8',
            marginBottom: 20,
          }}
        >
          FULL-STACK SOFTWARE ENGINEER · 4+ YEARS
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 60,
            fontWeight: 800,
            lineHeight: 1.12,
            marginBottom: 20,
          }}
        >
          Venkata Satyanarayana Agravarapu
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 28,
            color: '#cbd5e1',
            marginBottom: 36,
          }}
        >
          C# · ASP.NET Core · React.js · Next.js · TypeScript · SQL Server
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 22,
            color: '#7dd3fc',
          }}
        >
          nameissatya.vercel.app · Hyderabad, India
        </div>
      </div>
    ),
    { ...size }
  )
}
