export interface CapacitorConfig {
  appId: string;
  appName: string;
  webDir: string;
  server?: {
    url?: string;
    cleartext?: boolean;
    androidScheme?: string;
  };
  android?: {
    allowMixedContent?: boolean;
    backgroundColor?: string;
  };
  ios?: {
    contentInset?: string;
    backgroundColor?: string;
  };
}

const config: CapacitorConfig = {
  appId: 'eg.medbank.app',
  appName: 'بنك أسئلة الطب',
  webDir: 'public',
  server: {
    url: 'https://med-question-bank.vercel.app',
    cleartext: false,
    androidScheme: 'https',
  },
  android: {
    allowMixedContent: true,
    backgroundColor: '#0d9488',
  },
  ios: {
    contentInset: 'always',
    backgroundColor: '#0d9488',
  },
};

export default config;
