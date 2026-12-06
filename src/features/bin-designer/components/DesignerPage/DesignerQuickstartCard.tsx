// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/**
 * One-time orientation card for first-visit /designer landers.
 * Content composition over the shared QuickstartCard shell; flag state and
 * auto-dismiss-on-edit live in useDesignerFirstRun / DesignerPage.
 */

import { QuickstartCard } from '@/shared/components/QuickstartCard';
import { useTranslation } from '@/i18n';

interface DesignerQuickstartCardProps {
  readonly onDismiss: (method: 'got_it' | 'escape') => void;
}

export function DesignerQuickstartCard({ onDismiss }: DesignerQuickstartCardProps) {
  const t = useTranslation();

  return (
    <QuickstartCard
      titleId="designer-quickstart-title"
      title={t('binDesigner.quickstart.title')}
      rows={[
        { icon: <SlidersIcon />, text: t('binDesigner.quickstart.livePreview') },
        { icon: <CompartmentsIcon />, text: t('binDesigner.quickstart.features') },
        { icon: <DownloadIcon />, text: t('binDesigner.quickstart.export') },
      ]}
      dismissLabel={t('binDesigner.quickstart.dismiss')}
      onDismiss={onDismiss}
    />
  );
}

// ── Inline SVG icons (20×20) ──────────────────────────────────────────────────

function SlidersIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 6h14M3 14h14" strokeLinecap="round" />
      <circle cx="8" cy="6" r="2" fill="currentColor" />
      <circle cx="13" cy="14" r="2" fill="currentColor" />
    </svg>
  );
}

function CompartmentsIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="4" width="16" height="12" rx="1.5" />
      <path d="M10 4v12M2 10h8" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M10 3v9M6.5 8.5 10 12l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3.5 15.5h13" strokeLinecap="round" />
    </svg>
  );
}
