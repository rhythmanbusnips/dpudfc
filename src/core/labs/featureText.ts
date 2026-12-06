// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { FeatureFlag } from './types';

export function featureText(
  feature: FeatureFlag,
  t: (key: string) => string
): { readonly name: string; readonly description: string; readonly warning?: string } {
  if (!('nameKey' in feature)) {
    return { name: feature.name, description: feature.description, warning: feature.warning };
  }
  const warning = feature.warningKey ? t(feature.warningKey) : undefined;
  return { name: t(feature.nameKey), description: t(feature.descriptionKey), warning };
}
