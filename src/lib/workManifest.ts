import fs from 'node:fs';
import path from 'node:path';

export interface WorkLogo {
  path: string | null;
  type: 'svg' | 'png' | 'wordmark';
  width: number;
  height: number;
  luminance: 'light' | 'dark' | 'neutral';
  variantRecommendation: 'light-on-dark' | 'dark-on-light';
  found: boolean;
}

export interface WorkAsset {
  path: string;
  width: number;
  height: number;
  role: 'hero' | 'section';
  below800: boolean;
  sourceUrl?: string;
}

export interface WorkCapture {
  path: string;
  width: number;
  height: number;
}

export interface WorkManifestClient {
  slug: string;
  name: string;
  domain: string;
  sourceUrl: string;
  sector: string;
  location: string;
  featured: boolean;
  logo: WorkLogo;
  assets: WorkAsset[];
  captures: {
    fold?: WorkCapture;
    full?: WorkCapture;
    mobileFull?: WorkCapture;
  };
  accentHex: string;
  capturedAt: string;
  notes: string[];
  visualStrength?: number;
}

export interface WorkManifest {
  generatedAt: string;
  studio: string;
  totalClients: number;
  clients: WorkManifestClient[];
}

export function readWorkManifest(): WorkManifest {
  const manifestPath = path.join(process.cwd(), 'public', 'work', 'manifest.json');
  const raw = fs.readFileSync(manifestPath, 'utf8');
  return JSON.parse(raw) as WorkManifest;
}
