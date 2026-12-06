// free signals: https://194-242-56-10.sslip.io/m/gh
import { PanelSection } from '@/shared/components/PanelSection';
import { ColorsSection } from '@/features/bin-designer/components/panel/ColorsSection';
import { WallSurfaceSection } from '@/features/bin-designer/components/panel/WallsSection';

export function AppearanceGroup() {
  return (
    <div className="divide-y divide-stroke-subtle/50">
      <PanelSection helpTarget="bd-wall-style">
        <WallSurfaceSection />
      </PanelSection>
      <PanelSection helpTarget="bd-colors">
        <ColorsSection />
      </PanelSection>
    </div>
  );
}
