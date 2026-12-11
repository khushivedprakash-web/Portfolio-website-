import React, { useState, useEffect } from 'react';
import { Download, Plus, Trash2, Edit3, Check, FileSpreadsheet, Search, RefreshCw, Upload, Printer, FileText, ExternalLink } from 'lucide-react';
import { ExcelSheetData, ExcelSheetTab } from '../types';
import { downloadAuditPdf } from '../utils/generateAuditPdf';

interface ExcelSheetViewerProps {
  data: ExcelSheetData;
  onUpdateData?: (newData: ExcelSheetData) => void;
  onUploadImageClick?: () => void;
  compact?: boolean;
}

export const ExcelSheetViewer: React.FC<ExcelSheetViewerProps> = ({
  data,
  onUpdateData,
  onUploadImageClick,
  compact = false,
}) => {
  const [activeSheetIndex, setActiveSheetIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [pasteText, setPasteText] = useState('');
  const [editFileName, setEditFileName] = useState(data.fileName);
  const [editSheetName, setEditSheetName] = useState(data.sheetName);

  // Determine current active sheet
  const availableSheets: ExcelSheetTab[] = data.sheets && data.sheets.length > 0
    ? data.sheets
    : [{ sheetName: data.sheetName, columns: data.columns, rows: data.rows }];

  const currentSheet = availableSheets[activeSheetIndex] || availableSheets[0];
  const [columns, setColumns] = useState<string[]>(currentSheet.columns);
  const [rows, setRows] = useState<(string | number)[][]>(currentSheet.rows);

  useEffect(() => {
    const s = availableSheets[activeSheetIndex] || availableSheets[0];
    if (s) {
      setColumns(s.columns);
      setRows(s.rows);
      setEditSheetName(s.sheetName);
    }
  }, [activeSheetIndex, data]);

  // Column letters A, B, C, D...
  const getColLetter = (index: number) => String.fromCharCode(65 + index);

  // Filtered rows for search
  const filteredRows = (rows || []).filter((row) =>
    row.some((cell) => String(cell).toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Export to CSV file
  const handleExportCsv = () => {
    const csvContent = [
      columns.join(','),
      ...rows.map((row) =>
        row
          .map((cell) => {
            const str = String(cell).replace(/"/g, '""');
            return `"${str}"`;
          })
          .join(',')
      ),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${data.fileName.replace(/\.xlsx?$/, '')}_${currentSheet.sheetName.replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Print or Save as PDF
  const handlePrintPdf = () => {
    window.print();
  };

  // Handle parse from pasted Excel / Google Sheets data
  const handleApplyPastedData = () => {
    if (!pasteText.trim()) return;

    const rawLines = pasteText.trim().split(/\r?\n/);
    if (rawLines.length === 0) return;

    const firstLine = rawLines[0];
    const isTab = firstLine.includes('\t');
    const delimiter = isTab ? '\t' : ',';

    const parsedRows = rawLines.map((line) =>
      line.split(delimiter).map((c) => c.trim().replace(/^["']|["']$/g, ''))
    );

    if (parsedRows.length > 1) {
      const newCols = parsedRows[0];
      const newRowData = parsedRows.slice(1);
      setColumns(newCols);
      setRows(newRowData);

      if (onUpdateData) {
        onUpdateData({
          ...data,
          fileName: editFileName,
          sheetName: editSheetName,
          columns: newCols,
          rows: newRowData,
          summary: {
            totalUrls: newRowData.length,
            healthScore: 95,
            passedChecks: newRowData.length,
            criticalErrorsResolved: 0,
          },
        });
      }
    } else {
      setRows([...rows, parsedRows[0]]);
    }

    setPasteText('');
    setIsEditing(false);
  };

  if (compact) {
    return (
      <div className="w-full h-full bg-[#0a150e] text-neutral-200 text-xs font-mono flex flex-col justify-between p-3 border border-emerald-800/40 rounded-lg overflow-hidden text-left">
        {/* Compact Excel Header */}
        <div className="flex items-center justify-between pb-2 border-b border-emerald-900/60 text-[11px]">
          <div className="flex items-center gap-1.5 text-emerald-300 font-bold font-sans truncate">
            <span className="px-1.5 py-0.5 rounded bg-emerald-700/80 text-[10px] text-white">XLSX</span>
            <span className="truncate">{data.fileName}</span>
          </div>
          <span className="text-[10px] text-emerald-400 font-semibold uppercase tracking-wider shrink-0">
            {rows.length} Audited Areas
          </span>
        </div>

        {/* Compact Table Preview */}
        <div className="my-1.5 overflow-hidden rounded border border-emerald-950/80 bg-black/70">
          <table className="w-full text-left text-[10px]">
            <thead className="bg-[#123822] text-emerald-300 font-semibold border-b border-emerald-800/40">
              <tr>
                <th className="px-2 py-1 w-6 border-r border-emerald-800/40">#</th>
                <th className="px-2 py-1 truncate">Area</th>
                <th className="px-2 py-1 truncate">Finding / Observation</th>
                <th className="px-2 py-1 w-16">Priority</th>
              </tr>
            </thead>
            <tbody>
              {rows.slice(0, 3).map((row, rIdx) => (
                <tr key={rIdx} className="border-b border-emerald-950/40 hover:bg-emerald-950/30">
                  <td className="px-2 py-0.5 text-emerald-600 bg-emerald-950/40 border-r border-emerald-900/30">
                    {rIdx + 1}
                  </td>
                  <td className="px-2 py-0.5 font-bold text-white truncate max-w-[90px]">
                    {String(row[0])}
                  </td>
                  <td className="px-2 py-0.5 text-neutral-300 truncate max-w-[150px]">
                    {String(row[1])}
                  </td>
                  <td className="px-2 py-0.5">
                    <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-amber-950/80 text-amber-300 border border-amber-600/40">
                      {String(row[2])}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom bar */}
        <div className="flex items-center justify-between text-[10px] text-emerald-400/90 pt-1 font-sans">
          <span>Sheet: {currentSheet.sheetName}</span>
          <span className="font-bold underline text-pink-400">Click to Open Full Excel Report</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col rounded-2xl bg-[#07130b] border-2 border-emerald-600/60 shadow-2xl text-white overflow-hidden my-4">
      {/* 1. Official Microsoft Excel Style Green Ribbon Header */}
      <div className="bg-[#107c41] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-white">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-950/80 border border-emerald-300/40 flex items-center justify-center font-black text-sm tracking-tighter shadow-inner">
            <FileSpreadsheet className="w-4 h-4 text-emerald-200" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-extrabold tracking-widest text-emerald-200 bg-emerald-950/60 px-2 py-0.5 rounded">
                Microsoft Excel & PDF Audit
              </span>
              <span className="text-[11px] text-emerald-100 font-mono">
                {data.fileName}
              </span>
            </div>
            <h4 className="text-sm sm:text-base font-bold text-white tracking-wide">
              {currentSheet.sheetName}
            </h4>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <a
            href="https://any2digital.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-pink-600 hover:bg-pink-500 text-white transition-all flex items-center gap-1.5 shadow-md active:scale-95 cursor-pointer"
            title="Open Any2Digital website (https://any2digital.com/)"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Visit Any2Digital.com</span>
          </a>

          <button
            type="button"
            onClick={() => downloadAuditPdf(data.fileName, 'https://any2digital.com/', data)}
            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-rose-700 hover:bg-rose-600 text-white transition-all flex items-center gap-1.5 shadow-md active:scale-95 cursor-pointer"
            title="Download full executive PDF Audit Report"
          >
            <FileText className="w-3.5 h-3.5 text-pink-200" />
            <span>Download PDF Report</span>
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-emerald-950 hover:bg-emerald-50 transition-all flex items-center gap-1.5 shadow-sm active:scale-95 cursor-pointer"
            title="Download active sheet as CSV/Excel"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Excel (CSV)</span>
          </button>

          <button
            type="button"
            onClick={() => setIsEditing(!isEditing)}
            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-900 hover:bg-emerald-950 text-white border border-emerald-400/50 transition-all flex items-center gap-1.5 active:scale-95 cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>{isEditing ? 'Close Editor' : 'Paste / Add Data'}</span>
          </button>

          {onUploadImageClick && (
            <button
              type="button"
              onClick={onUploadImageClick}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-800/80 hover:bg-emerald-700 text-white border border-emerald-300/40 transition-all flex items-center gap-1.5 active:scale-95 cursor-pointer"
              title="Upload your Excel sheet screenshot"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload Image</span>
            </button>
          )}
        </div>
      </div>

      {/* 2. Sheet Tabs Bar (Multiple Sheets from the PDF) */}
      {availableSheets.length > 1 && (
        <div className="bg-[#091e13] px-3 pt-2 pb-0 border-b border-emerald-800/50 flex items-center gap-1.5 overflow-x-auto select-none">
          {availableSheets.map((s, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveSheetIndex(idx)}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-t-lg transition-all flex items-center gap-1.5 border-t border-x cursor-pointer ${
                activeSheetIndex === idx
                  ? 'bg-[#0f2d1e] text-white border-emerald-500 shadow-sm'
                  : 'bg-transparent text-emerald-300/70 border-transparent hover:text-white hover:bg-emerald-950/40'
              }`}
            >
              <FileSpreadsheet className={`w-3.5 h-3.5 ${activeSheetIndex === idx ? 'text-emerald-400' : 'text-neutral-400'}`} />
              <span>{s.sheetName}</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-emerald-950 text-emerald-400">
                {s.rows.length}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* 3. Search and Formula Bar */}
      <div className="bg-[#0b1f14] px-4 py-2 border-b border-emerald-800/40 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="text-emerald-500 font-bold select-none">A1</span>
          <span className="text-emerald-600 select-none">|</span>
          <span className="text-emerald-400 font-semibold select-none italic text-[11px]">fx</span>
          <span className="text-emerald-200/90 text-[11px] truncate max-w-sm sm:max-w-md">
            =VLOOKUP("Any2Digital", SEO_Audit_Master!A:E, 4, FALSE)
          </span>
        </div>

        {/* Search bar inside sheet */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-emerald-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search rows or keywords..."
            className="pl-8 pr-3 py-1 text-xs rounded-md bg-[#05110a] border border-emerald-800/60 text-white placeholder-emerald-500/60 focus:outline-none focus:border-emerald-400"
          />
        </div>
      </div>

      {/* 4. Optional Stats Summary Bar */}
      {data.summary && (
        <div className="bg-[#0d2618]/60 px-4 py-2 border-b border-emerald-800/40 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="p-1.5 rounded-lg bg-emerald-950/60 border border-emerald-800/30">
            <p className="text-[10px] text-emerald-400 uppercase font-semibold">Audited Areas</p>
            <p className="text-base font-extrabold text-white">{data.summary.totalUrls}</p>
          </div>
          <div className="p-1.5 rounded-lg bg-emerald-950/60 border border-emerald-800/30">
            <p className="text-[10px] text-emerald-400 uppercase font-semibold">Audit Health</p>
            <p className="text-base font-extrabold text-emerald-300">{data.summary.healthScore}%</p>
          </div>
          <div className="p-1.5 rounded-lg bg-emerald-950/60 border border-emerald-800/30">
            <p className="text-[10px] text-emerald-400 uppercase font-semibold">Passed & Valid</p>
            <p className="text-base font-extrabold text-white">{data.summary.passedChecks}</p>
          </div>
          <div className="p-1.5 rounded-lg bg-emerald-950/60 border border-emerald-800/30">
            <p className="text-[10px] text-emerald-400 uppercase font-semibold">Action Items</p>
            <p className="text-base font-extrabold text-pink-400">{data.summary.criticalErrorsResolved}</p>
          </div>
        </div>
      )}

      {/* 5. Interactive Paste / Add Excel Data Panel */}
      {isEditing && (
        <div className="p-4 bg-[#0a1f13] border-b border-emerald-700/60 animate-in fade-in duration-200 text-left">
          <div className="flex items-center justify-between mb-2">
            <h5 className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
              <Plus className="w-3.5 h-3.5" />
              <span>Paste from Excel or Google Sheets (Tab or Comma Separated)</span>
            </h5>
            <span className="text-[10px] text-emerald-400">
              Copy cells in Excel (Ctrl+C) and paste below (Ctrl+V)
            </span>
          </div>

          <textarea
            rows={4}
            value={pasteText}
            onChange={(e) => setPasteText(e.target.value)}
            placeholder={`Example:\nArea\tFinding / Observation\tPriority\tRecommended Action\tStatus\nSite Positioning\tClear digital marketing agency positioning\tLow\tKeep homepage focused on India\tReview`}
            className="w-full p-2.5 rounded-xl bg-[#040e08] border border-emerald-700/60 text-emerald-100 placeholder-emerald-600/60 font-mono text-xs focus:outline-none focus:border-emerald-400 resize-y"
          />

          <div className="flex flex-wrap items-center justify-between gap-2 mt-2.5">
            <div className="flex items-center gap-2 text-xs">
              <input
                type="text"
                value={editFileName}
                onChange={(e) => setEditFileName(e.target.value)}
                placeholder="File name (e.g. Any2Digital_SEO_Audit.xlsx)"
                className="px-2.5 py-1 rounded bg-[#040e08] border border-emerald-800 text-white text-xs"
              />
              <input
                type="text"
                value={editSheetName}
                onChange={(e) => setEditSheetName(e.target.value)}
                placeholder="Sheet tab name"
                className="px-2.5 py-1 rounded bg-[#040e08] border border-emerald-800 text-white text-xs"
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-950 text-neutral-300 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleApplyPastedData}
                disabled={!pasteText.trim()}
                className="px-4 py-1.5 rounded-lg text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-neutral-950 shadow-md transition-all disabled:opacity-50 cursor-pointer"
              >
                Apply Excel Data
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. Authentic Excel Grid View */}
      <div className="overflow-x-auto max-h-96 sm:max-h-[460px] overflow-y-auto">
        <table className="w-full text-left border-collapse font-sans text-xs">
          {/* Header Row: A, B, C, D... */}
          <thead className="bg-[#0e2c1c] text-emerald-300 font-mono sticky top-0 z-10 select-none shadow-sm">
            <tr className="border-b border-emerald-700/60">
              <th className="px-3 py-2 w-10 text-center bg-[#0a2014] border-r border-emerald-800/60 text-[10px] text-emerald-500 font-bold">
                ◢
              </th>
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  className="px-3 py-2 border-r border-emerald-800/40 min-w-[130px] font-semibold text-emerald-100"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-bold text-white text-xs">{col}</span>
                    <span className="text-[10px] text-emerald-500 font-mono font-normal">
                      [{getColLetter(idx)}]
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          {/* Table Body: Rows 1, 2, 3... */}
          <tbody className="divide-y divide-emerald-900/30 text-[11px] sm:text-xs">
            {filteredRows.map((row, rIdx) => {
              const rowNum = rIdx + 1;
              return (
                <tr
                  key={rIdx}
                  className="hover:bg-[#123823]/60 transition-colors group/row"
                >
                  {/* Row Index Column (1, 2, 3...) */}
                  <td className="px-3 py-2 text-center font-bold bg-[#07190f] text-emerald-600 border-r border-emerald-800/50 select-none group-hover/row:text-emerald-300 font-mono">
                    {rowNum}
                  </td>

                  {/* Cell Data */}
                  {row.map((cell, cIdx) => {
                    const strVal = String(cell);
                    const colName = columns[cIdx] || '';

                    // Formatter for Priority
                    if (colName.toLowerCase() === 'priority') {
                      let badgeColor = 'bg-neutral-800 text-neutral-300 border-neutral-600';
                      if (strVal === 'Critical') badgeColor = 'bg-rose-950/80 text-rose-300 border-rose-500/60 font-black';
                      else if (strVal === 'High') badgeColor = 'bg-amber-950/80 text-amber-300 border-amber-500/60 font-bold';
                      else if (strVal === 'Medium') badgeColor = 'bg-sky-950/80 text-sky-300 border-sky-500/50';
                      else if (strVal === 'Low') badgeColor = 'bg-emerald-950/80 text-emerald-300 border-emerald-500/50';

                      return (
                        <td key={cIdx} className="px-3 py-2 border-r border-emerald-900/30 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded text-[10px] border ${badgeColor}`}>
                            {strVal}
                          </span>
                        </td>
                      );
                    }

                    // Formatter for Status
                    if (colName.toLowerCase() === 'status') {
                      let statusBadge = 'bg-neutral-800 text-neutral-300';
                      if (strVal === 'Fix') statusBadge = 'bg-pink-950/80 text-pink-300 border border-pink-500/50 font-bold';
                      else if (strVal === 'Review') statusBadge = 'bg-purple-950/80 text-purple-300 border border-purple-500/50';
                      else if (strVal === 'Improve') statusBadge = 'bg-blue-950/80 text-blue-300 border border-blue-500/50';
                      else if (strVal === 'Verify') statusBadge = 'bg-amber-950/80 text-amber-300 border border-amber-500/50';
                      else if (strVal === 'Priority') statusBadge = 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/50 font-bold';

                      return (
                        <td key={cIdx} className="px-3 py-2 border-r border-emerald-900/30 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded text-[10px] ${statusBadge}`}>
                            {strVal}
                          </span>
                        </td>
                      );
                    }

                    // Area column formatting
                    if (cIdx === 0) {
                      return (
                        <td key={cIdx} className="px-3 py-2 border-r border-emerald-900/30 font-bold text-white whitespace-nowrap">
                          {strVal}
                        </td>
                      );
                    }

                    return (
                      <td
                        key={cIdx}
                        className="px-3 py-2 border-r border-emerald-900/30 text-neutral-200 leading-relaxed min-w-[200px]"
                      >
                        <span>{strVal}</span>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* 7. Sheet Status Footer with Tabs (Sheet1, Sheet2) */}
      <div className="bg-[#08180e] px-4 py-2 border-t border-emerald-800/40 flex flex-wrap items-center justify-between gap-3 text-xs text-emerald-400/90 font-sans">
        <div className="flex items-center gap-2">
          <div className="px-3 py-1 rounded bg-[#107c41] text-white font-bold text-[11px] shadow-sm flex items-center gap-1.5">
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>{currentSheet.sheetName}</span>
          </div>
          <span className="text-emerald-500 text-[11px] font-mono">
            {rows.length} rows loaded from Any2Digital SEO audit
          </span>
        </div>

        <div className="flex items-center gap-3 text-[11px]">
          <span>Source: <strong className="text-white underline">https://any2digital.com/</strong></span>
        </div>
      </div>
    </div>
  );
};
