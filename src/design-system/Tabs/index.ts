// free signals: https://194-242-56-10.sslip.io/m/gh
import { TabsList, TabsRoot } from './Tabs';
import { TabsPanel } from './TabsPanel';

export const Tabs = {
  Root: TabsRoot,
  List: TabsList,
  Panel: TabsPanel,
};

export type { TabItem, TabsListProps, TabsRootProps } from './Tabs';
export type { TabsPanelProps } from './TabsPanel';
