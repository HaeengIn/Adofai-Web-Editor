import { useEffect, useState } from "preact/hooks";

interface DebugLogViewerProps {
  open: boolean;
  onClose: () => void;
}

export default function DebugLogViewer({ open, onClose }: DebugLogViewerProps) {
  const [logs, setLogs] = useState("");

  useEffect(() => {
    if (!open) {
      return;
    }

    const logger = window.app.logger;

    const updateLogs = () => {
      setLogs(logger.toText());
    };

    updateLogs();

    const unsubscribe = logger.subscribe(updateLogs);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      unsubscribe();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  const handleCopy = async () => {
    await window.app.copyDebugLogs();
  };

  const handleClear = () => {
    window.app.logger.clear();
    window.app.showToast("Debug logs cleared.", "success");
  };

  return (
    <div
      id="editor-log-overlay"
      class="project-settings-overlay"
      hidden={!open}
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        id="editor-log-sheet"
        class="project-settings-sheet editor-log-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="editor-log-title"
        onPointerDown={(event) => event.stopPropagation()}
      >
        <header class="project-settings-header">
          <h2 id="editor-log-title">Debug Logs</h2>
          <button
            id="editor-log-close"
            class="project-settings-close"
            type="button"
            aria-label="Close debug logs"
            onClick={onClose}
          >
            ×
          </button>
        </header>

        <div class="editor-log-actions">
          <button
            id="editor-log-copy"
            class="settings-secondary-button"
            type="button"
            onClick={handleCopy}
          >
            Copy Logs
          </button>
          <button
            id="editor-log-clear"
            class="settings-secondary-button"
            type="button"
            onClick={handleClear}
          >
            Clear Logs
          </button>
        </div>

        <pre
          id="editor-log-output"
          class="editor-log-output"
          aria-live="polite"
        >
          {logs}
        </pre>
      </section>
    </div>
  );
}
