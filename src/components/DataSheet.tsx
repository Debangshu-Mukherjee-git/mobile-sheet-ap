import { TrashIcon } from "../assets/icons";
import { useSheetStore } from "../store/useSheetStore";

export function DataSheet() {
    const { columns, rows, updateCell, deleteRow, hiddenColumns } = useSheetStore();
    
    const visibleColumns = columns.map((col, i) => ({ col, index: i })).filter(({ index }) => !hiddenColumns.has(index));
  
    return (
      <div className="flex-1 overflow-auto bg-gray-50">
        <div className="p-3">
          <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200">
                  <tr>
                    {visibleColumns.map(({ col, index }) => (
                      <th key={index} className="px-3 py-3 text-left min-w-[140px] md:min-w-[180px]">
                        <div className="flex items-center">
                          <span className="text-sm font-semibold text-slate-700">{col}</span>
                        </div>
                      </th>
                    ))}
                    <th className="px-3 py-3 w-16 text-center">
                      <TrashIcon className="h-4 w-4 text-gray-400 mx-auto" />
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {rows.map((row, r) => (
                    <tr key={r} className="hover:bg-blue-50/50 transition-colors group">
                      {visibleColumns.map(({ index: c }) => (
                        <td key={c} className="px-3 py-2">
                          <input
                            className="w-full px-2 py-2 text-sm bg-transparent border border-transparent rounded focus:border-blue-400 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                            value={row[c]}
                            onChange={(e) => updateCell(r, c, e.target.value)}
                            inputMode="text"
                            autoComplete="off"
                            style={{ fontSize: 16 }}
                          />
                        </td>
                      ))}
                      <td className="px-3 py-2 text-center">
                        <button
                          onClick={() => {
                            if (confirm("Delete this row?")) {
                              deleteRow(r);
                            }
                          }}
                          className="p-2 rounded-lg transition-colors"
                          aria-label="Delete row"
                        >
                          <TrashIcon className="h-4 w-4 text-red-600" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
  
          {rows.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <p className="text-lg font-medium">No rows yet</p>
              <p className="text-sm mt-1">Click "Add Row" to get started</p>
            </div>
          )}
        </div>
      </div>
    );
  }
  