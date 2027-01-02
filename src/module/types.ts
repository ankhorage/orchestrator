import type { ModuleAction } from '../actions/types';

export interface ModuleContext<TConfig = unknown> {
  config: TConfig;
  moduleId: string;
  projectRoot: string;
}

export interface ModuleDefinition<TConfig = unknown> {
  id: string;
  dependencies?: string[];
  version?: string;
  plan(context: ModuleContext<TConfig>): ModuleAction[] | Promise<ModuleAction[]>;
}
