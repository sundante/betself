// Capacitor configuration for packaging BetSelf to Apple App Store & Google Play
// Run: npm i @capacitor/core @capacitor/cli && npx cap add ios && npx cap add android
export interface CapacitorConfig {
  appId: string;
  appName: string;
  webDir: string;
  bundledWebRuntime?: boolean;
  ios?: {
    contentInset?: 'automatic' | 'scrollableAxes' | 'never' | 'always';
    preferredContentMode?: 'recommended' | 'mobile' | 'desktop';
    backgroundColor?: string;
  };
  android?: {
    backgroundColor?: string;
  };
  plugins?: Record<string, Record<string, unknown>>;
}

const config: CapacitorConfig = {
  appId: 'app.betself',
  appName: 'BetSelf',
  webDir: 'dist',
  ios: {
    contentInset: 'automatic',
    preferredContentMode: 'mobile',
    backgroundColor: '#FAF7F2',
  },
  android: {
    backgroundColor: '#FAF7F2',
  },
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      backgroundColor: '#FAF7F2',
      showSpinner: false,
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#FAF7F2',
    },
  },
};

export default config;
