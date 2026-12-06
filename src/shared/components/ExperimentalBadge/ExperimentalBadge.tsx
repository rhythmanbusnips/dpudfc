// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { Badge } from '@/design-system';
import { useTranslation } from '@/i18n';

export function ExperimentalBadge() {
  const t = useTranslation();
  return <Badge tone="info">{t('settings.experimental')}</Badge>;
}
