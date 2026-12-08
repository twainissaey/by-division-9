import React from 'react';

interface BadgeArtworkProps {
  badgeId: string;
  unlocked: boolean;
  className?: string;
}

const BADGE_THEMES: Record<string, { primary: string; secondary: string }> = {
  first_sort: { primary: '#059669', secondary: '#A7F3D0' },
  streak_5: { primary: '#2563EB', secondary: '#BFDBFE' },
  streak_10: { primary: '#4F46E5', secondary: '#C7D2FE' },
  zero_contamination: { primary: '#0D9488', secondary: '#99F6E4' },
  circular_economist: { primary: '#1D4ED8', secondary: '#DBEAFE' },
  compost_chemist: { primary: '#15803D', secondary: '#BBF7D0' },
  circuit_savior: { primary: '#0F766E', secondary: '#CCFBF1' },
  hazmat_specialist: { primary: '#C2410C', secondary: '#FED7AA' },
  speed_sorter: { primary: '#B45309', secondary: '#FDE68A' },
  eco_master: { primary: '#0F172A', secondary: '#FDE047' },
};

export const BadgeArtwork: React.FC<BadgeArtworkProps> = ({
  badgeId,
  unlocked,
  className = 'w-16 h-16',
}) => {
  const theme = BADGE_THEMES[badgeId] ?? { primary: '#334155', secondary: '#E2E8F0' };
  const fillPrimary = unlocked ? theme.primary : '#E2E8F0';
  const fillSecondary = unlocked ? theme.secondary : '#F8FAFC';
  const strokeColor = unlocked ? '#0F172A' : '#94A3B8';

  const renderGlyph = () => {
    switch (badgeId) {
      case 'first_sort':
        return (
          <path
            d="M36 49 L44 57 L61 38"
            stroke={unlocked ? '#FFFFFF' : '#94A3B8'}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      case 'streak_5':
      case 'streak_10':
        return (
          <path
            d="M50 28 L39 48 H49 L45 66 L59 44 H49 Z"
            fill={fillSecondary}
            stroke={strokeColor}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        );
      case 'zero_contamination':
        return (
          <g>
            <circle cx="48" cy="48" r="14" fill="none" stroke={fillSecondary} strokeWidth="4" />
            <path d="M41 48 L46 53 L56 42" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      case 'circular_economist':
        return (
          <g stroke={fillSecondary} strokeWidth="3.5" strokeLinecap="round" fill="none">
            <path d="M48 30 A18 18 0 0 1 65 44" />
            <path d="M64 54 A18 18 0 0 1 36 60" />
            <path d="M31 48 A18 18 0 0 1 42 31" />
          </g>
        );
      case 'compost_chemist':
        return (
          <path
            d="M48 30 C60 38 60 54 48 64 C36 54 36 38 48 30 Z"
            fill={fillSecondary}
            stroke={strokeColor}
            strokeWidth="2.5"
          />
        );
      case 'circuit_savior':
        return (
          <g>
            <rect x="38" y="38" width="20" height="20" rx="3" fill={fillSecondary} stroke={strokeColor} strokeWidth="2.5" />
            <path d="M48 30 V38 M48 58 V66 M30 48 H38 M58 48 H66" stroke={fillSecondary} strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case 'hazmat_specialist':
        return (
          <g>
            <polygon points="48,30 65,60 31,60" fill={fillSecondary} stroke={strokeColor} strokeWidth="2.5" strokeLinejoin="round" />
            <line x1="48" y1="41" x2="48" y2="50" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
            <circle cx="48" cy="55" r="1.75" fill={strokeColor} />
          </g>
        );
      case 'speed_sorter':
        return (
          <g>
            <circle cx="48" cy="50" r="14" fill={fillSecondary} stroke={strokeColor} strokeWidth="2.5" />
            <path d="M48 41 V50 L54 54" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
            <rect x="44" y="31" width="8" height="4" rx="1" fill={fillSecondary} stroke={strokeColor} strokeWidth="2" />
          </g>
        );
      case 'eco_master':
        return (
          <polygon
            points="48,27 54,40 68,42 58,52 60,66 48,59 36,66 38,52 28,42 42,40"
            fill={fillSecondary}
            stroke={strokeColor}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        );
      default:
        return null;
    }
  };

  return (
    <svg viewBox="0 0 96 96" className={className} aria-hidden="true" fill="none">
      {/* Outer Shield / Hexagon Medal */}
      <polygon
        points="48,8 82,26 82,66 48,88 14,66 14,26"
        fill={fillPrimary}
        stroke={strokeColor}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <polygon
        points="48,15 75,30 75,62 48,80 21,62 21,30"
        fill="none"
        stroke={unlocked ? fillSecondary : '#CBD5E1'}
        strokeWidth="1.5"
        strokeDasharray={unlocked ? undefined : '4 3'}
      />
      {renderGlyph()}
    </svg>
  );
};
