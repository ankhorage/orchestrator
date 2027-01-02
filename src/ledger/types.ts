import type { ModuleAction } from '../actions/types';

interface PackageAdditionOperation {
  kind: 'pkg-add';
  name: string;
  dev?: boolean;
  version?: string;
}

interface FileWriteOperation {
  kind: 'file-write';
  path: string;
  prevContent: null | string;
}

interface TextBlockInsertOperation {
  blockId: string;
  created: boolean;
  kind: 'text-block-insert';
  path: string;
}

interface JsonSetOperation {
  jsonPath: string;
  kind: 'json-set';
  next: unknown;
  path: string;
  prev: unknown;
  prevExists: boolean;
}

interface JsonFileSnapshotOperation {
  kind: 'json-file-snapshot';
  path: string;
  prevContent: null | string;
}

export type AppliedOperation =
  | FileWriteOperation
  | JsonFileSnapshotOperation
  | JsonSetOperation
  | PackageAdditionOperation
  | TextBlockInsertOperation;

export interface ModuleLedger {
  actions: ModuleAction[];
  applied: AppliedOperation[];
  config: unknown;
  dependencies: string[];
  installedAt: string;
  moduleId: string;
  moduleVersion?: string;
}
