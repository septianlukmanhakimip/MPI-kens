import React from 'react';

interface EverydayObjectSvgProps {
  objectId: string;
  showOverlay?: boolean;
}

export const EverydayObjectSvg: React.FC<EverydayObjectSvgProps> = ({
  objectId,
  showOverlay = false,
}) => {
  switch (objectId) {
    case 'rambu':
      return (
        <svg viewBox="0 0 180 150" className="w-full h-36" role="img" aria-label="Ilustrasi Rambu Peringatan">
          {/* Pole */}
          <rect x="85" y="108" width="10" height="36" rx="2" fill="#64748B" />
          {/* Warning triangle sign */}
          <polygon
            points="90,16 146,112 34,112"
            fill="#FEF08A"
            stroke="#DC2626"
            strokeWidth="8"
            strokeLinejoin="round"
          />
          <rect x="87" y="54" width="6" height="28" rx="3" fill="#0F172A" />
          <circle cx="90" cy="94" r="3.5" fill="#0F172A" />
          {showOverlay && (
            <polygon
              points="90,16 146,112 34,112"
              fill="rgba(37, 99, 235, 0.15)"
              stroke="#1D4ED8"
              strokeWidth="3"
              strokeDasharray="6 4"
            />
          )}
        </svg>
      );

    case 'ubin':
      return (
        <svg viewBox="0 0 180 150" className="w-full h-36" role="img" aria-label="Ilustrasi Ubin Lantai">
          <rect x="38" y="22" width="104" height="104" rx="4" fill="#E2E8F0" stroke="#475569" strokeWidth="3" />
          <rect x="48" y="32" width="84" height="84" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
          <path d="M90 32 V116 M48 74 H132" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="90" cy="74" r="10" fill="#DBEAFE" stroke="#64748B" strokeWidth="1.5" />
          {showOverlay && (
            <rect
              x="38"
              y="22"
              width="104"
              height="104"
              fill="rgba(37, 99, 235, 0.15)"
              stroke="#1D4ED8"
              strokeWidth="3"
              strokeDasharray="6 4"
            />
          )}
        </svg>
      );

    case 'buku':
      return (
        <svg viewBox="0 0 180 150" className="w-full h-36" role="img" aria-label="Ilustrasi Buku Tulis">
          {/* Cover */}
          <rect x="36" y="18" width="108" height="114" rx="4" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="3" />
          {/* Spine */}
          <rect x="36" y="18" width="16" height="114" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="2" />
          {/* Label on book */}
          <rect x="64" y="38" width="66" height="32" rx="3" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.5" />
          <line x1="72" y1="50" x2="122" y2="50" stroke="#94A3B8" strokeWidth="2" />
          <line x1="72" y1="60" x2="112" y2="60" stroke="#CBD5E1" strokeWidth="2" />
          {showOverlay && (
            <rect
              x="36"
              y="18"
              width="108"
              height="114"
              fill="rgba(37, 99, 235, 0.2)"
              stroke="#0F172A"
              strokeWidth="3"
              strokeDasharray="6 4"
            />
          )}
        </svg>
      );

    case 'jendela':
      return (
        <svg viewBox="0 0 180 150" className="w-full h-36" role="img" aria-label="Ilustrasi Jendela Kelas">
          {/* Outer frame */}
          <rect x="26" y="24" width="128" height="102" rx="3" fill="#BAE6FD" stroke="#334155" strokeWidth="4" />
          {/* Window panes */}
          <line x1="90" y1="24" x2="90" y2="126" stroke="#334155" strokeWidth="4" />
          <line x1="26" y1="75" x2="154" y2="75" stroke="#334155" strokeWidth="3" />
          {/* Glass reflection */}
          <line x1="38" y1="36" x2="54" y2="52" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <line x1="102" y1="36" x2="118" y2="52" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          {showOverlay && (
            <rect
              x="26"
              y="24"
              width="128"
              height="102"
              fill="rgba(37, 99, 235, 0.15)"
              stroke="#1D4ED8"
              strokeWidth="3"
              strokeDasharray="6 4"
            />
          )}
        </svg>
      );

    case 'layangan':
      return (
        <svg viewBox="0 0 180 150" className="w-full h-36" role="img" aria-label="Ilustrasi Layang-layang">
          {/* Tail */}
          <path d="M90 128 Q104 138 96 146" fill="none" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
          {/* Kite diamond */}
          <polygon
            points="90,14 136,52 90,128 44,52"
            fill="#FDE68A"
            stroke="#0F172A"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Cross sticks */}
          <line x1="90" y1="14" x2="90" y2="128" stroke="#92400E" strokeWidth="2.5" />
          <line x1="44" y1="52" x2="136" y2="52" stroke="#92400E" strokeWidth="2.5" />
          {showOverlay && (
            <polygon
              points="90,14 136,52 90,128 44,52"
              fill="rgba(37, 99, 235, 0.18)"
              stroke="#1D4ED8"
              strokeWidth="3"
              strokeDasharray="6 4"
            />
          )}
        </svg>
      );

    case 'atap':
    default:
      return (
        <svg viewBox="0 0 180 150" className="w-full h-36" role="img" aria-label="Ilustrasi Potongan Atap Rumah">
          {/* House base (faded so roof stands out) */}
          <rect x="40" y="84" width="100" height="52" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
          <rect x="78" y="102" width="24" height="34" fill="#CBD5E1" />
          {/* Triangular Roof */}
          <polygon
            points="90,18 152,84 28,84"
            fill="#FCA5A5"
            stroke="#991B1B"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {showOverlay && (
            <polygon
              points="90,18 152,84 28,84"
              fill="rgba(37, 99, 235, 0.2)"
              stroke="#1D4ED8"
              strokeWidth="3"
              strokeDasharray="6 4"
            />
          )}
        </svg>
      );
  }
};
