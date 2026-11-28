interface EditorSettingsProps {
  onOpenDebugLogs: () => void;
}

export default function EditorSettings({
  onOpenDebugLogs,
}: EditorSettingsProps) {
  return (
    <div id="editor-settings-overlay" class="project-settings-overlay" hidden>
      <section
        id="editor-settings-sheet"
        class="project-settings-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="editor-settings-title"
      >
        <header class="project-settings-header">
          <h2 id="editor-settings-title">Editor Settings</h2>
          <button
            id="editor-settings-close"
            class="project-settings-close"
            type="button"
            aria-label="Close editor settings"
          >
            ×
          </button>
        </header>
        <div class="project-settings-scroll">
          <section class="settings-section">
            <h3>View</h3>
            <label class="editor-setting-toggle">
              <span>Grid</span>
              <input id="editor-setting-grid" type="checkbox" checked />
            </label>
          </section>
          <section class="settings-section">
            <h3>Playback</h3>
            <label class="settings-field">
              <span>Editor Offset</span>
              <div class="settings-number-unit">
                <input
                  id="editor-setting-offset"
                  type="text"
                  inputmode="decimal"
                  step="any"
                  value="0"
                />
                <span>ms</span>
              </div>
            </label>
            <p class="settings-local-note">
              Editor-only visual timing compensation. Positive values delay the
              level visuals; negative values advance them. Music and hitsounds
              stay locked together.
            </p>
          </section>
          <section class="settings-section">
            <h3>Notice</h3>
            <button
              id="editor-open-welcome-button"
              class="settings-secondary-button editor-settings-wide-button"
              type="button"
            >
              Open notice
            </button>
          </section>
          <section class="settings-section">
            <h3>Debug</h3>
            <label class="editor-setting-toggle">
              <span>Info</span>
              <input id="editor-setting-info" type="checkbox" checked />
            </label>
            <button
              id="editor-open-logs-button"
              class="settings-secondary-button editor-settings-wide-button"
              type="button"
              onClick={onOpenDebugLogs}
            >
              Open Debug Logs
            </button>
            <p class="settings-local-note">
              Debug logs contain editor actions, warnings, and errors that can
              be copied when reporting a bug.
            </p>
          </section>
          <section class="settings-section">
            <h3>Storage</h3>
            <button
              id="editor-clear-cache-button"
              class="settings-danger-button"
              type="button"
            >
              Clear All Editor Cache
            </button>
            <p class="settings-local-note">
              Deletes the autosaved level, cached local song, editor
              preferences, and saved debug logs from this browser.
            </p>
          </section>
          <div class="editor-about-footer">
            <strong>ADOFAI Web Editor</strong>
            <p>Version 1.0</p>
            <p>
              This project was created with permission from 7th Beat Games.
              <br />
              This is an unofficial, fan-made project, and is not affiliated nor
              endorsed by 7th Beat Games.
            </p>
            <p>
              Created by Ssimille | Special thanks by hotduck, PowerFactory,
              Almcsur1512, sajabe, Plorald
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
