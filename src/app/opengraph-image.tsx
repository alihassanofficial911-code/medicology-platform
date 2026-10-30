import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'بنك أسئلة الطب | Med Question Bank Egypt';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #030d17 0%, #082138 45%, #0f766e 100%)',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          color: 'white',
          padding: '60px 48px',
          position: 'relative',
        }}
      >
        {/* Ambient Glows */}
        <div
          style={{
            position: 'absolute',
            top: '-80px',
            right: '-80px',
            width: '420px',
            height: '420px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(20, 184, 166, 0.35) 0%, rgba(0, 0, 0, 0) 70%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-100px',
            left: '-100px',
            width: '420px',
            height: '420px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(14, 165, 233, 0.25) 0%, rgba(0, 0, 0, 0) 70%)',
          }}
        />

        {/* Top Branding Pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '10px 24px',
            borderRadius: '9999px',
            backgroundColor: 'rgba(255, 255, 255, 0.12)',
            border: '1.5px solid rgba(45, 212, 191, 0.4)',
            fontSize: '22px',
            fontWeight: 800,
            color: '#5eead4',
            marginBottom: '32px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
          }}
        >
          <span style={{ fontSize: '26px' }}>🩺</span>
          <span>المنصة الطبية الذكية لطلاب كليات الطب في مصر</span>
        </div>

        {/* Main Title */}
        <div
          style={{
            fontSize: '66px',
            fontWeight: 900,
            textAlign: 'center',
            lineHeight: 1.15,
            letterSpacing: '-0.03em',
            marginBottom: '16px',
            color: '#ffffff',
            textShadow: '0 4px 16px rgba(0, 0, 0, 0.4)',
          }}
        >
          بنك أسئلة الطب | Med Question Bank
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: '26px',
            fontWeight: 600,
            color: '#cbd5e1',
            textAlign: 'center',
            marginBottom: '44px',
            maxWidth: '900px',
            lineHeight: 1.4,
          }}
        >
          التدريب الإكلينيكي التفاعلي الأقوى لطلاب الطب والامتياز والبورد في مصر
        </div>

        {/* 3 Prominent Feature Badges */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '18px',
          }}
        >
          {/* Badge 1 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              backgroundColor: 'rgba(13, 148, 136, 0.35)',
              border: '2px solid rgba(45, 212, 191, 0.65)',
              padding: '14px 28px',
              borderRadius: '20px',
              fontSize: '24px',
              fontWeight: 800,
              color: '#ffffff',
              boxShadow: '0 8px 24px rgba(13, 148, 136, 0.25)',
            }}
          >
            <span style={{ fontSize: '26px' }}>💎</span>
            <span>+4,800 حالة إكلينيكية</span>
          </div>

          {/* Badge 2 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              border: '2px solid rgba(255, 255, 255, 0.25)',
              padding: '14px 28px',
              borderRadius: '20px',
              fontSize: '24px',
              fontWeight: 800,
              color: '#f8fafc',
            }}
          >
            <span style={{ fontSize: '26px' }}>📚</span>
            <span>16 مادة طبية شاملة</span>
          </div>

          {/* Badge 3 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              backgroundColor: 'rgba(245, 158, 11, 0.25)',
              border: '2px solid rgba(251, 191, 36, 0.7)',
              padding: '14px 28px',
              borderRadius: '20px',
              fontSize: '24px',
              fontWeight: 800,
              color: '#fef3c7',
              boxShadow: '0 8px 24px rgba(245, 158, 11, 0.2)',
            }}
          >
            <span style={{ fontSize: '26px' }}>⚡</span>
            <span>شروحات USMLE & EMLE</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
