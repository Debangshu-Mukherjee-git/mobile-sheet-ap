import { ColumnManager } from "./components/ColumnManager";
import { DataSheet } from "./components/DataSheet";
import InstallPrompt from "./components/InstallPrompt";
import { Toolbar } from "./components/Toolbar";

export default function App() {
  return (
    <>
      <div className="h-screen flex flex-col bg-gray-50">
        <Toolbar />
        <ColumnManager />
        <DataSheet />
      </div>
      <InstallPrompt />
    </>
  );
}