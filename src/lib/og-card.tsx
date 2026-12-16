import { ImageResponse } from 'next/og';

export const OG_SIZE = {
  width: 1200,
  height: 630,
};

export interface OgCardConfig {
  eyebrow: string;
  title: string;
  subtitleEn: string;
  subtitleAr: string;
  badges: Array<{ label: string; accent?: 'teal' | 'amber' | 'slate' }>;
  routeLabel: string;
}

export function renderMedicologyOgCard(config: OgCardConfig) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #020b14 0%, #071f33 48%, #0d6e66 100%)',
          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
          color: '#ffffff',
          padding: '54px 64px',
          position: 'relative',
        }}
      >
        {/* Ambient Decorative Glows */}
        <div
          style={{
            position: 'absolute',
            top: '-90px',
            right: '-90px',
            width: '440px',
            height: '440px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(20,184,166,0.34) 0%, rgba(0,0,0,0) 70%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-110px',
            left: '-90px',
            width: '420px',
            height: '420px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(0,0,0,0) 70%)',
          }}
        />

        {/* Top Header Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '18px',
                background: 'linear-gradient(135deg, #14b8a6 0%, #059669 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 24px rgba(20, 184, 166, 0.35)',
                fontSize: '30px',
                fontWeight: 900,
              }}
            >
              M
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontSize: '32px',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                  color: '#ffffff',
                }}
              >
                Medicology
              </span>
              <span
                style={{
                  fontSize: '16px',
                  fontWeight: 600,
                  color: '#5eead4',
                }}
              >
                Smart Medical Platform
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '10px 22px',
              borderRadius: '9999px',
              backgroundColor: 'rgba(255,255,255,0.1)',
              border: '1.5px solid rgba(94, 234, 212, 0.45)',
              color: '#99f6e4',
              fontSize: '18px',
              fontWeight: 700,
            }}
          >
            {config.eyebrow}
          </div>
        </div>

        {/* Center Main Content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            marginTop: '12px',
            marginBottom: '12px',
          }}
        >
          <div
            style={{
              fontSize: '58px',
              fontWeight: 900,
              lineHeight: 1.12,
              letterSpacing: '-0.025em',
              color: '#ffffff',
              maxWidth: '1020px',
            }}
          >
            {config.title}
          </div>
          <div
            style={{
              fontSize: '24px',
              fontWeight: 600,
              color: '#cbd5e1',
              lineHeight: 1.4,
              maxWidth: '960px',
            }}
          >
            {config.subtitleEn}
          </div>
          <div
            style={{
              fontSize: '24px',
              fontWeight: 700,
              color: '#5eead4',
              lineHeight: 1.4,
              maxWidth: '960px',
            }}
          >
            {config.subtitleAr}
          </div>
        </div>

        {/* Bottom Badges + URL */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            paddingTop: '20px',
            borderTop: '1px solid rgba(255,255,255,0.14)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            {config.badges.map((badge, idx) => {
              const styleMap =
                badge.accent === 'teal'
                  ? {
                      bg: 'rgba(13, 148, 136, 0.38)',
                      border: 'rgba(45, 212, 191, 0.65)',
                      color: '#ffffff',
                    }
                  : badge.accent === 'amber'
                  ? {
                      bg: 'rgba(245, 158, 11, 0.25)',
                      border: 'rgba(251, 191, 36, 0.65)',
                      color: '#fef3c7',
                    }
                  : {
                      bg: 'rgba(255, 255, 255, 0.1)',
                      border: 'rgba(255, 255, 255, 0.25)',
                      color: '#f1f5f9',
                    };
              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '10px 20px',
                    borderRadius: '14px',
                    backgroundColor: styleMap.bg,
                    border: `1.5px solid ${styleMap.border}`,
                    color: styleMap.color,
                    fontSize: '19px',
                    fontWeight: 800,
                  }}
                >
                  {badge.label}
                </div>
              );
            })}
          </div>

          <div
            style={{
              fontSize: '18px',
              fontWeight: 700,
              color: '#94a3b8',
            }}
          >
            {config.routeLabel}
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
    }
  );
}
