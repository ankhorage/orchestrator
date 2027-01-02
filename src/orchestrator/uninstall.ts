import type { CommandExecutor, FileSystem } from '../fs/types';
import type { ModuleLedger } from '../ledger/types';

import { revertAppliedOperations } from './revertAppliedOperations';

export async function uninstallFromLedger(args: {
  commandExecutor: CommandExecutor;
  fileSystem: FileSystem;
  ledger: ModuleLedger;
  projectRoot: string;
}): Promise<void> {
  const { projectRoot, ledger, fileSystem, commandExecutor } = args;
  await revertAppliedOperations({
    applied: ledger.applied,
    commandExecutor,
    fileSystem,
    moduleId: ledger.moduleId,
    projectRoot,
  });
}
