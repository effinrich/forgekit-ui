export interface ForgekitTurboGeneratorDefaults {
  libraryDir?: string;
  packageName?: string;
  architecture?: 'default' | 'feature-based' | 'fsd';
  skipInstall?: boolean;
  skipCodegen?: boolean;
}

export interface TurboPlopApi {
  setGenerator(name: string, config: Record<string, unknown>): unknown;
}

export declare function registerForgekitGenerators(
  plop: TurboPlopApi,
  defaults?: ForgekitTurboGeneratorDefaults
): void;

export default function generator(plop: TurboPlopApi): void;
