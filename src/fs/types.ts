export interface CommandResult {
  code: number;
  stderr: string;
  stdout: string;
}

export interface FileSystem {
  ensureDir(path: string): Promise<void>;
  exists(path: string): Promise<boolean>;
  readDir(path: string): Promise<string[]>;
  readJson<T>(path: string): Promise<null | T>;
  readText(path: string): Promise<null | string>;
  remove(path: string): Promise<void>;
  writeJson(path: string, value: unknown): Promise<void>;
  writeText(path: string, content: string): Promise<void>;
}

export interface CommandExecutor {
  exec(cwd: string, command: string, args: string[]): Promise<CommandResult>;
}

export interface OrchestratorServices {
  commandExecutor: CommandExecutor;
  fileSystem: FileSystem;
  now?: () => string;
}
