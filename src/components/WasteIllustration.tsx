import React from 'react';

interface WasteIllustrationProps {
  itemId: string;
  className?: string;
}

export const WasteIllustration: React.FC<WasteIllustrationProps> = ({
  itemId,
  className = 'w-20 h-20',
}) => {
  const renderArtwork = () => {
    switch (itemId) {
      case 'soda_can':
        return (
          <g>
            <rect x="30" y="20" width="36" height="58" rx="6" fill="#E11D48" stroke="#0F172A" strokeWidth="2.5" />
            <rect x="30" y="20" width="36" height="8" rx="3" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2.5" />
            <rect x="30" y="70" width="36" height="8" rx="3" fill="#94A3B8" stroke="#0F172A" strokeWidth="2.5" />
            <path d="M32 45 L64 38 L64 52 L32 58 Z" fill="#FFF1F2" opacity="0.9" />
            <ellipse cx="48" cy="20" rx="14" ry="2.5" fill="#94A3B8" />
          </g>
        );
      case 'banana_peel':
        return (
          <g>
            <path d="M46 18 C46 18 42 36 22 60 C18 65 25 71 32 64 C40 55 46 42 48 34" fill="#FACC15" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M48 18 C48 18 52 38 74 62 C78 67 69 73 63 65 C54 55 50 42 48 34" fill="#FDE047" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M47 28 C47 45 45 64 49 74 C51 78 57 76 56 70 C54 60 51 44 49 32" fill="#EAB308" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="44" y="13" width="6" height="8" rx="2" fill="#78350F" stroke="#0F172A" strokeWidth="2" />
          </g>
        );
      case 'notebook_paper':
        return (
          <g>
            <rect x="24" y="16" width="48" height="64" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
            <line x1="34" y1="16" x2="34" y2="80" stroke="#F43F5E" strokeWidth="1.5" />
            <line x1="24" y1="30" x2="72" y2="30" stroke="#93C5FD" strokeWidth="1.5" />
            <line x1="24" y1="40" x2="72" y2="40" stroke="#93C5FD" strokeWidth="1.5" />
            <line x1="24" y1="50" x2="72" y2="50" stroke="#93C5FD" strokeWidth="1.5" />
            <line x1="24" y1="60" x2="72" y2="60" stroke="#93C5FD" strokeWidth="1.5" />
            <line x1="24" y1="70" x2="72" y2="70" stroke="#93C5FD" strokeWidth="1.5" />
            <circle cx="29" cy="26" r="2" fill="#CBD5E1" />
            <circle cx="29" cy="48" r="2" fill="#CBD5E1" />
            <circle cx="29" cy="70" r="2" fill="#CBD5E1" />
          </g>
        );
      case 'chip_bag':
        return (
          <g>
            <path d="M26 20 L70 20 L66 76 L30 76 Z" fill="#F97316" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="24" y="16" width="48" height="6" rx="2" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2" />
            <rect x="28" y="74" width="40" height="6" rx="2" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2" />
            <circle cx="48" cy="46" r="13" fill="#FEF08A" stroke="#0F172A" strokeWidth="2" />
            <path d="M38 46 Q48 36 58 46 Q48 56 38 46 Z" fill="#FACC15" />
            <path d="M34 28 L42 28 M54 62 L62 62" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          </g>
        );
      case 'aa_battery':
        return (
          <g>
            <rect x="42" y="14" width="12" height="6" rx="1.5" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2" />
            <rect x="34" y="20" width="28" height="60" rx="4" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
            <rect x="34" y="20" width="28" height="22" rx="3" fill="#D97706" stroke="#0F172A" strokeWidth="2.5" />
            <path d="M48 25 V37 M42 31 H54" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <path d="M43 66 H53" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case 'glass_bottle':
        return (
          <g>
            <path d="M42 14 H54 V28 L64 40 V76 C64 79 61 81 58 81 H38 C35 81 32 79 32 76 V40 L42 28 Z" fill="#BAE6FD" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="40" y="12" width="16" height="5" rx="1.5" fill="#0284C7" stroke="#0F172A" strokeWidth="2" />
            <rect x="35" y="48" width="26" height="18" rx="2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
            <path d="M39 54 H57 M39 60 H51" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
          </g>
        );
      case 'greasy_pizza_box':
        return (
          <g>
            <polygon points="18,46 50,24 80,42 48,66" fill="#D97706" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points="18,46 48,66 48,76 18,56" fill="#B45309" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points="48,66 80,42 80,52 48,76" fill="#92400E" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <ellipse cx="49" cy="45" rx="12" ry="7" fill="#78350F" opacity="0.45" />
            <circle cx="56" cy="40" r="4" fill="#EF4444" opacity="0.85" />
            <circle cx="42" cy="48" r="3" fill="#78350F" opacity="0.55" />
          </g>
        );
      case 'ceramic_mug':
        return (
          <g>
            <path d="M28 30 H62 V68 C62 74 56 78 45 78 C34 78 28 74 28 68 Z" fill="#E2E8F0" stroke="#0F172A" strokeWidth="2.5" />
            <path d="M62 38 C73 38 75 58 62 60" fill="none" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M44 30 L48 45 L41 55 L49 68" fill="none" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <polygon points="64,72 74,77 67,82" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2" />
          </g>
        );
      case 'pet_bottle':
        return (
          <g>
            <rect x="42" y="13" width="12" height="7" rx="1.5" fill="#2563EB" stroke="#0F172A" strokeWidth="2" />
            <path d="M40 20 H56 L62 34 V76 C62 79 59 81 56 81 H40 C37 81 34 79 34 76 V34 Z" fill="#E0F2FE" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="34" y="45" width="28" height="16" fill="#3B82F6" stroke="#0F172A" strokeWidth="1.5" />
            <line x1="35" y1="68" x2="61" y2="68" stroke="#7DD3FC" strokeWidth="2" />
            <line x1="35" y1="73" x2="61" y2="73" stroke="#7DD3FC" strokeWidth="2" />
          </g>
        );
      case 'phone_charger':
        return (
          <g>
            <path d="M24 68 C24 44 68 62 66 36 C65 26 52 24 46 32" fill="none" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
            <rect x="18" y="64" width="14" height="16" rx="2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
            <rect x="21" y="79" width="8" height="5" fill="#94A3B8" stroke="#0F172A" strokeWidth="1.5" />
            <rect x="40" y="28" width="12" height="12" rx="2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
            <rect x="43" y="22" width="6" height="6" fill="#CBD5E1" stroke="#0F172A" strokeWidth="1.5" />
          </g>
        );
      case 'thermal_receipt':
        return (
          <g>
            <path d="M30 16 L66 16 L66 78 L60 73 L54 78 L48 73 L42 78 L36 73 L30 78 Z" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <line x1="37" y1="26" x2="59" y2="26" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="37" y1="36" x2="51" y2="36" stroke="#94A3B8" strokeWidth="2" />
            <line x1="55" y1="36" x2="59" y2="36" stroke="#94A3B8" strokeWidth="2" />
            <line x1="37" y1="45" x2="50" y2="45" stroke="#94A3B8" strokeWidth="2" />
            <line x1="55" y1="45" x2="59" y2="45" stroke="#94A3B8" strokeWidth="2" />
            <line x1="37" y1="58" x2="59" y2="58" stroke="#0F172A" strokeWidth="2" />
          </g>
        );
      case 'coffee_cup':
        return (
          <g>
            <polygon points="30,30 66,30 60,78 36,78" fill="#FDE68A" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points="32,44 64,44 62,62 34,62" fill="#92400E" stroke="#0F172A" strokeWidth="2" />
            <path d="M27 25 H69 V31 H27 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="33" y="19" width="30" height="6" rx="2" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
          </g>
        );
      case 'pb_jar':
        return (
          <g>
            <rect x="32" y="18" width="32" height="9" rx="2" fill="#DC2626" stroke="#0F172A" strokeWidth="2.5" />
            <rect x="29" y="27" width="38" height="50" rx="7" fill="#F1F5F9" stroke="#0F172A" strokeWidth="2.5" />
            <rect x="29" y="40" width="38" height="22" fill="#3B82F6" stroke="#0F172A" strokeWidth="1.5" />
            <circle cx="48" cy="51" r="6" fill="#FDE047" />
          </g>
        );
      case 'shipping_box':
        return (
          <g>
            <polygon points="18,40 48,26 78,40 48,54" fill="#D97706" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points="18,40 48,54 48,74 18,60" fill="#B45309" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points="48,54 78,40 78,60 48,74" fill="#92400E" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <line x1="33" y1="33" x2="63" y2="47" stroke="#FEF3C7" strokeWidth="3" />
          </g>
        );
      case 'coffee_grounds':
        return (
          <g>
            <polygon points="24,34 72,34 60,74 36,74" fill="#F5F5F4" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M29 34 C34 22 62 22 67 34 Z" fill="#451A03" stroke="#0F172A" strokeWidth="2.5" />
            <circle cx="42" cy="29" r="1.5" fill="#92400E" />
            <circle cx="52" cy="27" r="1.5" fill="#92400E" />
            <circle cx="48" cy="31" r="1.5" fill="#92400E" />
          </g>
        );
      case 'cfl_bulb':
        return (
          <g>
            <rect x="40" y="64" width="16" height="16" rx="2" fill="#94A3B8" stroke="#0F172A" strokeWidth="2.5" />
            <rect x="37" y="55" width="22" height="10" rx="2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
            <path d="M40 55 V45 C34 45 34 37 48 37 C62 37 62 29 48 29 C34 29 34 21 48 21 C58 21 58 29 56 32" fill="none" stroke="#FDE047" strokeWidth="6" strokeLinecap="round" />
            <path d="M40 55 V45 C34 45 34 37 48 37 C62 37 62 29 48 29 C34 29 34 21 48 21 C58 21 58 29 56 32" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
          </g>
        );
      case 'old_smartphone':
        return (
          <g>
            <rect x="30" y="14" width="36" height="68" rx="6" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
            <rect x="34" y="22" width="28" height="48" rx="2" fill="#475569" />
            <path d="M35 28 L52 44 L44 54 L61 66" fill="none" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
            <path d="M52 44 L61 36" fill="none" stroke="#CBD5E1" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="48" cy="75" r="2.5" fill="#94A3B8" />
          </g>
        );
      case 'styrofoam_tray':
        return (
          <g>
            <polygon points="16,44 50,26 80,44 46,62" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points="16,44 46,62 46,72 16,54" fill="#E2E8F0" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points="46,62 80,44 80,54 46,72" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <line x1="35" y1="36" x2="62" y2="52" stroke="#94A3B8" strokeWidth="1.5" />
          </g>
        );
      case 'clean_foil':
        return (
          <g>
            <polygon points="34,26 52,20 68,30 72,48 62,68 40,72 24,58 26,38" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M34 26 L46 44 L68 30 M46 44 L40 72 M46 44 L62 68 M26 38 L46 44" stroke="#64748B" strokeWidth="2" fill="none" />
            <polygon points="42,27 52,24 58,34 47,40" fill="#F8FAFC" opacity="0.8" />
          </g>
        );
      case 'moldy_bread':
        return (
          <g>
            <path d="M26 34 C22 22 34 16 48 16 C62 16 74 22 70 34 L66 74 C66 77 63 79 60 79 H36 C33 79 30 77 30 74 Z" fill="#D97706" stroke="#0F172A" strokeWidth="2.5" />
            <path d="M31 35 C28 26 37 22 48 22 C59 22 68 26 65 35 L62 73 H34 Z" fill="#FEF3C7" />
            <circle cx="42" cy="44" r="5" fill="#15803D" opacity="0.75" />
            <circle cx="54" cy="57" r="6.5" fill="#166534" opacity="0.7" />
            <circle cx="43" cy="63" r="3" fill="#22C55E" opacity="0.65" />
          </g>
        );
      case 'bubble_wrap':
        return (
          <g>
            <rect x="20" y="22" width="56" height="52" rx="4" fill="#E0F2FE" stroke="#0F172A" strokeWidth="2.5" />
            {[32, 48, 64].map((cx) =>
              [34, 48, 62].map((cy) => (
                <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="1.5" />
              ))
            )}
          </g>
        );
      case 'nail_polish':
        return (
          <g>
            <rect x="41" y="16" width="14" height="22" rx="2" fill="#0F172A" />
            <rect x="30" y="38" width="36" height="38" rx="6" fill="#E11D48" stroke="#0F172A" strokeWidth="2.5" />
            <rect x="35" y="45" width="6" height="22" rx="2" fill="#FDA4AF" opacity="0.7" />
          </g>
        );
      case 'pyrex_beaker':
        return (
          <g>
            <path d="M30 22 H64 L60 28 V74 C60 77 57 79 54 79 H36 C33 79 30 77 30 74 Z" fill="#E0F2FE" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M44 26 L50 44 L42 56 L51 72" fill="none" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="34" y1="40" x2="41" y2="40" stroke="#0284C7" strokeWidth="2" />
            <line x1="34" y1="50" x2="41" y2="50" stroke="#0284C7" strokeWidth="2" />
            <line x1="34" y1="60" x2="41" y2="60" stroke="#0284C7" strokeWidth="2" />
          </g>
        );
      case 'lithium_powerbank':
        return (
          <g>
            <path d="M26 24 C26 20 70 20 70 24 C74 44 74 56 70 76 C70 80 26 80 26 76 C22 56 22 44 26 24 Z" fill="#334155" stroke="#0F172A" strokeWidth="2.5" />
            <path d="M48 34 L41 50 H49 L45 64 L56 46 H48 Z" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1" />
            <circle cx="34" cy="28" r="2" fill="#EF4444" />
          </g>
        );
      case 'circuit_board':
        return (
          <g>
            <rect x="20" y="22" width="56" height="52" rx="4" fill="#047857" stroke="#0F172A" strokeWidth="2.5" />
            <rect x="38" y="38" width="20" height="20" rx="2" fill="#1E293B" stroke="#FACC15" strokeWidth="1.5" />
            <path d="M26 30 H38 M58 30 H70 M26 66 H40 M56 66 H70 M48 22 V38 M48 58 V74" stroke="#FDE047" strokeWidth="2" strokeLinecap="round" />
            <circle cx="26" cy="30" r="2.5" fill="#FDE047" />
            <circle cx="70" cy="30" r="2.5" fill="#FDE047" />
            <circle cx="26" cy="66" r="2.5" fill="#FDE047" />
            <circle cx="70" cy="66" r="2.5" fill="#FDE047" />
          </g>
        );
      case 'aerosol_paint':
        return (
          <g>
            <rect x="44" y="14" width="8" height="8" rx="1" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
            <path d="M34 32 C34 24 62 24 62 32 V78 H34 Z" fill="#F97316" stroke="#0F172A" strokeWidth="2.5" />
            <rect x="34" y="44" width="28" height="18" fill="#FFF7ED" stroke="#0F172A" strokeWidth="1.5" />
            <path d="M48 47 L53 58 H43 Z" fill="#EA580C" />
          </g>
        );
      case 'tin_soup_can':
        return (
          <g>
            <rect x="28" y="22" width="40" height="56" rx="4" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2.5" />
            <ellipse cx="48" cy="22" rx="20" ry="5" fill="#E2E8F0" stroke="#0F172A" strokeWidth="2.5" />
            <line x1="28" y1="36" x2="68" y2="36" stroke="#64748B" strokeWidth="2" />
            <line x1="28" y1="48" x2="68" y2="48" stroke="#64748B" strokeWidth="2" />
            <line x1="28" y1="60" x2="68" y2="60" stroke="#64748B" strokeWidth="2" />
          </g>
        );
      case 'usb_drive':
        return (
          <g>
            <rect x="38" y="16" width="20" height="16" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2.5" />
            <rect x="42" y="21" width="4" height="5" fill="#0F172A" />
            <rect x="50" y="21" width="4" height="5" fill="#0F172A" />
            <rect x="33" y="32" width="30" height="46" rx="5" fill="#0F766E" stroke="#0F172A" strokeWidth="2.5" />
            <circle cx="48" cy="68" r="3" fill="#CCFBF1" />
          </g>
        );
      case 'yard_leaves':
        return (
          <g>
            <path d="M48 16 C64 28 66 52 48 68 C30 52 32 28 48 16 Z" fill="#D97706" stroke="#0F172A" strokeWidth="2.5" />
            <path d="M48 22 V78" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M48 38 L57 31 M48 48 L38 41 M48 56 L56 49" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
            <path d="M24 54 C30 44 40 48 40 62 C30 66 22 62 24 54 Z" fill="#65A30D" stroke="#0F172A" strokeWidth="2" />
          </g>
        );
      case 'waxed_butcher_paper':
        return (
          <g>
            <polygon points="22,30 68,22 74,66 28,74" fill="#FCE7F3" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M30 44 L64 38 M32 56 L66 50" stroke="#F472B6" strokeWidth="2" strokeDasharray="4 4" />
            <circle cx="48" cy="50" r="9" fill="#FFFFFF" opacity="0.65" />
          </g>
        );
      case 'expired_meds':
        return (
          <g>
            <rect x="24" y="22" width="48" height="52" rx="4" fill="#E2E8F0" stroke="#0F172A" strokeWidth="2.5" />
            {[36, 58].map((cx) =>
              [34, 48, 62].map((cy) => (
                <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx="6" ry="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
              ))
            )}
          </g>
        );
      case 'ethernet_cable':
        return (
          <g>
            <circle cx="48" cy="52" r="20" fill="none" stroke="#2563EB" strokeWidth="6" />
            <circle cx="48" cy="52" r="14" fill="none" stroke="#0F172A" strokeWidth="2" />
            <rect x="42" y="16" width="12" height="14" rx="2" fill="#E2E8F0" stroke="#0F172A" strokeWidth="2" />
            <line x1="48" y1="30" x2="48" y2="38" stroke="#2563EB" strokeWidth="5" />
          </g>
        );
      case 'hdpe_milk_jug':
        return (
          <g>
            <rect x="38" y="14" width="14" height="7" rx="1.5" fill="#F59E0B" stroke="#0F172A" strokeWidth="2" />
            <path d="M36 21 H54 L66 38 V76 C66 79 63 81 60 81 H30 C27 81 24 79 24 76 V38 Z" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="49" y="40" width="9" height="18" rx="4" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2" />
          </g>
        );
      case 'eggshells':
        return (
          <g>
            <path d="M22 50 C22 36 32 26 42 26 C52 26 60 36 60 50 L50 45 L42 54 L33 45 Z" fill="#FEF3C7" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M38 66 C40 76 52 80 62 76 C72 72 76 60 72 48 L64 56 L54 50 L46 60 Z" fill="#FDE68A" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
          </g>
        );
      case 'disposable_mask':
        return (
          <g>
            <path d="M26 36 C16 36 16 60 26 60" fill="none" stroke="#0F172A" strokeWidth="2" />
            <path d="M70 36 C80 36 80 60 70 60" fill="none" stroke="#0F172A" strokeWidth="2" />
            <rect x="26" y="32" width="44" height="32" rx="4" fill="#7DD3FC" stroke="#0F172A" strokeWidth="2.5" />
            <line x1="26" y1="42" x2="70" y2="42" stroke="#0284C7" strokeWidth="1.5" />
            <line x1="26" y1="54" x2="70" y2="54" stroke="#0284C7" strokeWidth="1.5" />
          </g>
        );
      case 'dead_laptop':
        return (
          <g>
            <rect x="24" y="22" width="48" height="34" rx="3" fill="#334155" stroke="#0F172A" strokeWidth="2.5" />
            <rect x="28" y="26" width="40" height="26" fill="#0F172A" />
            <polygon points="16,74 80,74 72,56 24,56" fill="#94A3B8" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <line x1="32" y1="64" x2="64" y2="64" stroke="#334155" strokeWidth="2" />
          </g>
        );
      default:
        return (
          <circle cx="48" cy="48" r="24" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2.5" />
        );
    }
  };

  return (
    <svg
      viewBox="0 0 96 96"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      {renderArtwork()}
    </svg>
  );
};
