export interface ModuleDependency {
  name: string;
  dev?: boolean;
  version?: string;
}

export interface EnsurePackagesAction {
  add: ModuleDependency[];
  type: 'ensure-packages';
}

export interface WriteFileInstruction {
  content: string;
  path: string;
  overwrite?: boolean;
}

export interface WriteFilesAction {
  files: WriteFileInstruction[];
  type: 'write-files';
}

export interface JsonSetAction {
  jsonPath: string;
  path: string;
  type: 'json-set';
  value: unknown;
  createMissing?: boolean;
  expected?: unknown;
}

export interface PatchTextBlockAction {
  blockId: string;
  content: string;
  path: string;
  type: 'patch-text-block';
  anchor?: {
    find: string;
    position: 'after' | 'before';
  };
}

export type ModuleAction =
  EnsurePackagesAction | JsonSetAction | PatchTextBlockAction | WriteFilesAction;
