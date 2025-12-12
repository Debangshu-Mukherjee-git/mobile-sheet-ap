import { useState } from "react";
import { ChevronDownIcon, ColumnsIcon, EditIcon, EyeIcon, EyeOffIcon, TrashIcon } from "../assets/icons";
import { useSheetStore } from "../store/useSheetStore";

export function ColumnManager() {
    const { columns, deleteColumn, renameColumn, toggleColumnVisibility, hiddenColumns } = useSheetStore();
    const [isOpen, setIsOpen] = useState(false);
    const [editingCol, setEditingCol] = useState<number | null>(null);
    const [colDraft, setColDraft] = useState("");
  
    function startRename(i: number) {
      setEditingCol(i);
      setColDraft(columns[i]);
    }
  
    function confirmRename(i: number) {
      renameColumn(i, colDraft || columns[i]);
      setEditingCol(null);
      setColDraft("");
    }
  
    return (
      <div className="bg-white border-b">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 active:bg-gray-100 transition-colors"
        >
          <div className="flex items-center gap-2">
            <ColumnsIcon className="text-slate-600 h-5 w-5" />
            <span className="font-medium text-slate-700">Manage Columns</span>
            <span className="text-xs text-slate-500">({columns.length} total, {hiddenColumns.size} hidden)</span>
          </div>
          <ChevronDownIcon className={`text-slate-400 transition-transform h-5 w-5 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        
        {isOpen && (
          <div className="border-t bg-gray-50 max-h-96 overflow-y-auto">
            <div className="p-3 space-y-2">
              {columns.map((col, i) => (
                <div
                  key={i}
                  className={`bg-white rounded-lg border p-3 ${hiddenColumns.has(i) ? 'opacity-60' : ''}`}
                >
                  {editingCol === i ? (
                    <div className="flex items-center gap-2">
                      <input
                        className="flex-1 px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        value={colDraft}
                        onChange={(e) => setColDraft(e.target.value)}
                        autoFocus
                      />
                      <button
                        onClick={() => confirmRename(i)}
                        className="px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 active:bg-blue-800"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => {
                          setEditingCol(null);
                          setColDraft("");
                        }}
                        className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-slate-700 flex-1">{col}</span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => toggleColumnVisibility(i)}
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                          title={hiddenColumns.has(i) ? "Show column" : "Hide column"}
                        >
                          {hiddenColumns.has(i) ? (
                            <EyeOffIcon className="text-gray-400 h-5 w-5" />
                          ) : (
                            <EyeIcon className="text-blue-600 h-5 w-5" />
                          )}
                        </button>
                        <button
                          onClick={() => startRename(i)}
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                          title="Rename column"
                        >
                          <EditIcon className="text-slate-600 h-5 w-5" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Delete column "${col}"?`)) {
                              deleteColumn(i);
                            }
                          }}
                          className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete column"
                        >
                          <TrashIcon className="h-4 w-4 text-red-600" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }
  