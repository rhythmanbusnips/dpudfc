// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
declare module 'troika-three-text' {
  export function configureTextBuilder(config: {
    useWorker?: boolean;
    defaultFontURL?: string;
    unicodeFontsURL?: string;
  }): void;
}
