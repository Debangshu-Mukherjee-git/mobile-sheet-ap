import { create } from "zustand";

// Types
type CellValue = string | number | "";

interface SheetState {
  columns: string[];
  rows: CellValue[][];
  addColumn: (name?: string) => void;
  addRow: () => void;
  updateCell: (r: number, c: number, value: CellValue) => void;
  deleteRow: (r: number) => void;
  deleteColumn: (c: number) => void;
  renameColumn: (c: number, name: string) => void;
  toggleColumnVisibility: (c: number) => void;
  hiddenColumns: Set<number>;
}

// Store
export const useSheetStore = create<SheetState>((set, get) => ({
  columns: [
    "Candidate Name",
    "Age",
    "Mobile Number",
    "Total Experience",
    "Current Company & Designation",
    "Industry Type",
    "Education",
    "CTC",
    "Eligibility Status",
    "Remarks",
  ],
  rows: [Array(10).fill("")],
  hiddenColumns: new Set(),

  addColumn: (name) =>
    set((state) => {
      const newName = name ?? `Column ${state.columns.length + 1}`;
      return {
        columns: [...state.columns, newName],
        rows: state.rows.map((r) => [...r, ""]),
      };
    }),

  addRow: () =>
    set((state) => ({
      rows: [...state.rows, Array(get().columns.length).fill("")],
    })),

  updateCell: (r, c, value) =>
    set((state) => {
      const updated = state.rows.map((row, ri) => (ri === r ? [...row] : [...row]));
      updated[r][c] = value;
      return { rows: updated };
    }),

  deleteRow: (r) =>
    set((state) => ({ rows: state.rows.filter((_, i) => i !== r) })),

  deleteColumn: (c) =>
    set((state) => ({
      columns: state.columns.filter((_, i) => i !== c),
      rows: state.rows.map((row) => row.filter((_, i) => i !== c)),
      hiddenColumns: new Set([...state.hiddenColumns].map(idx => idx > c ? idx - 1 : idx).filter(idx => idx !== c))
    })),

  renameColumn: (c, name) =>
    set((state) => ({ columns: state.columns.map((col, i) => (i === c ? name : col)) })),

  toggleColumnVisibility: (c) =>
    set((state) => {
      const newHidden = new Set(state.hiddenColumns);
      if (newHidden.has(c)) {
        newHidden.delete(c);
      } else {
        newHidden.add(c);
      }
      return { hiddenColumns: newHidden };
    }),
}));
