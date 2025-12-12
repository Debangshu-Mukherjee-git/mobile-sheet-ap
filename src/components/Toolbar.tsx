import { DownloadIcon, PlusIcon } from "../assets/icons";
import { useSheetStore } from "../store/useSheetStore";
import { exportToExcel } from "../utils/exportExcel";

export function Toolbar() {
    const { columns, rows, addColumn, addRow } = useSheetStore();

    return (
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white sticky top-0 z-30 shadow-md">
            <div className="px-4 py-3 flex items-center justify-between">
                <h1 className="text-lg font-bold">Mobile Sheet</h1>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => exportToExcel(columns, rows)}
                        className="flex items-center gap-2 px-3 py-2 bg-white/20 hover:bg-white/30 active:bg-white/40 rounded-lg text-sm font-medium transition-colors backdrop-blur-sm"
                    >
                        <DownloadIcon className="h-4 w-4" />
                        <span className="hidden sm:inline">Export</span>
                    </button>
                </div>
            </div>
            <div className="px-4 pb-3 flex items-center gap-2">
                <button
                    onClick={() => {
                        const name = prompt("Column name:");
                        if (name) addColumn(name);
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 active:bg-white/40 rounded-lg text-sm font-medium transition-colors backdrop-blur-sm"
                >
                    <PlusIcon className="h-4 w-4" />
                    Add Column
                </button>
                <button
                    onClick={addRow}
                    className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 active:bg-green-700 rounded-lg text-sm font-medium transition-colors shadow-sm"
                >
                    <PlusIcon className="h-4 w-4" />
                    Add Row
                </button>
            </div>
        </div>
    );
}