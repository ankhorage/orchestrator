import { removeTextBlock } from '../fs/patchTextBlock';
import { resolveProjectPath } from '../fs/paths';
import type { CommandExecutor, FileSystem } from '../fs/types';
import type { AppliedOperation } from '../ledger/types';

/*** Restore a file to its previous content, removing it when it did not exist. */
async function restoreFileContent(
  fileSystem: FileSystem,
  absolutePath: string,
  prevContent: null | string,
): Promise<void> {
  if (prevContent === null) {
    await fileSystem.remove(absolutePath);
  } else {
    await fileSystem.writeText(absolutePath, prevContent);
  }
}

/*** Revert applied module operations in reverse order for rollback and uninstall. */
export async function revertAppliedOperations(args: {
  applied: AppliedOperation[];
  commandExecutor: CommandExecutor;
  fileSystem: FileSystem;
  moduleId: string;
  projectRoot: string;
}): Promise<void> {
  const { projectRoot, applied, fileSystem, commandExecutor, moduleId } = args;

  for (const operation of [...applied].reverse()) {
    switch (operation.kind) {
      case 'file-write':
      case 'json-file-snapshot': {
        const absolutePath = resolveProjectPath(projectRoot, operation.path);
        await restoreFileContent(fileSystem, absolutePath, operation.prevContent);
        break;
      }

      case 'text-block-insert': {
        const absolutePath = resolveProjectPath(projectRoot, operation.path);
        if (operation.created) {
          await fileSystem.remove(absolutePath);
        } else {
          await removeTextBlock({
            fileSystem,
            filePath: absolutePath,
            blockId: operation.blockId,
          });
        }
        break;
      }

      case 'pkg-add': {
        const result = await commandExecutor.exec(projectRoot, 'bun', ['remove', operation.name]);
        if (result.code !== 0) {
          throw new Error(
            `Package uninstall failed for ${operation.name} (${moduleId}): ${
              result.stderr || result.stdout
            }`,
          );
        }
        break;
      }

      case 'json-set': {
        break;
      }

      default: {
        const exhaustive: never = operation;
        return exhaustive;
      }
    }
  }
}
