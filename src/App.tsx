import { useState } from "preact/hooks";
import EditorSettings from "./components/EditorSettings";
import DebugLogViewer from "./components/DebugLogViewer";

export default function App() {
  const [debugLogViewer, setDebugLogViewer] = useState(false);

  return (
    <>
      <EditorSettings onOpenDebugLogs={() => setDebugLogViewer(true)} />
      <DebugLogViewer
        open={debugLogViewer}
        onClose={() => setDebugLogViewer(false)}
      />
    </>
  );
}
