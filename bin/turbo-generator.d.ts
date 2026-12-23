export interface ForgekitTurboGeneratorDefaults {
  libraryDir?: string;
  packageName?: string;
  architecture?: 'default' | 'feature-based' | 'fsd';
  skipInstall?: boolean;
  skipCodegen?: boolean;
}

export interface ForgekitFeatureAnswers {
  appDir: string;
  feature: string;
  component: string;
}

export declare function parseTurboGenArgs(argv?: string[]): string[];
export declare function looksLikeAppDir(value: string | undefined): boolean;
export declare function resolveForgekitFeatureAnswers(
  raw?: Partial<ForgekitFeatureAnswers> & Record<string, unknown>,
  argv?: string[]
): ForgekitFeatureAnswers;

export interface TurboPlopApi {
  setGenerator(name: string, config: Record<string, unknown>): unknown;
}

export declare function registerForgekitGenerators(
  plop: TurboPlopApi,
  defaults?: ForgekitTurboGeneratorDefaults
): void;

export default function generator(plop: TurboPlopApi): void;
