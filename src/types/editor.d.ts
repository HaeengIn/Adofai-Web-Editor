export {};

declare global {
  interface Window {
    app: {
      logger: {
        toText(): string;
        subscribe(listener: () => void): () => void;
        clear(): void;
      };
      copyDebugLogs(): Promise<boolean>;
      showToast(message: string, type?: string): void;
    };
  }
}
