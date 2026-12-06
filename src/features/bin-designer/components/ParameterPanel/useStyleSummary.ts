// free signals: https://194-242-56-10.sslip.io/m/gh
import { useDesignerStore } from '@/features/bin-designer/store';
import { useTranslation } from '@/i18n';

export function useStyleSummary(): string | undefined {
  const t = useTranslation();
  const colorsEnabled = useDesignerStore((s) => s.params.featureColors.enabled);
  return colorsEnabled ? t('binDesigner.group.colors') : undefined;
}
