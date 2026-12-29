import React, { useState, useEffect } from 'react';
import { Download, Plus, Edit3, FileSpreadsheet, Search, Upload, FileText, ExternalLink } from 'lucide-react';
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

  const getColLetter = (index: number) => String.fromCharCode(65 + index);

  const filteredRows = (rows || []).filter((row) =>
    row.some((cell) => String(cell).toLowerCase().includes(searchTerm.toLowerCase()))
  );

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
      <div className="w-full h-full bg-[#050B0D] text-[#A6ADAD] text-xs font-mono flex flex-col justify-between p-3 border border-[#063C38] rounded-lg overflow-hidden text-left">
        <div className="flex items-center justify-between pb-2 border-b border-[#063C38] text-[11px]">
          <div className="flex items-center gap-1.5 text-white font-bold font-sans truncate">
            <span className="px-1.5 py-0.5 rounded bg-[#063C38] text-[10px] text-[#D7FF4F]">XLSX</span>
            <span className="truncate">{data.fileName}</span>
          </div>
          <span className="text-[10px] text-[#D7FF4F] font-semibold uppercase tracking-wider shrink-0 tabular-nums">
            {rows.length} Audited Areas
          </span>
        </div>

        <div className="my-1.5 overflow-hidden rounded border border-[#063C38] bg-[#050B0D]">
          <table className="w-full text-left text-[10px]">
            <thead className="bg-[#092B2B] text-[#D7FF4F] font-semibold border-b border-[#063C38]">
              <tr>
                <th className="px-2 py-1 w-6 border-r border-[#063C38]">#</th>
                <th className="px-2 py-1 truncate">Area</th>
                <th className="px-2 py-1 truncate">Finding / Observation</th>
                <th className="px-2 py-1 w-16">Priority</th>
              </tr>
            </thead>
            <tbody>
              {rows.slice(0, 3).map((row, rIdx) => (
                <tr key={rIdx} className="border-b border-[#063C38]/50 hover:bg-[#092B2B]/50">
                  <td className="px-2 py-0.5 text-[#D7FF4F]/80 bg-[#092B2B]/40 border-r border-[#063C38]/50 tabular-nums">
                    {rIdx + 1}
                  </td>
                  <td className="px-2 py-0.5 font-bold text-white truncate max-w-[90px]">
                    {String(row[0])}
                  </td>
                  <td className="px-2 py-0.5 text-[#A6ADAD] truncate max-w-[150px]">
                    {String(row[1])}
                  </td>
                  <td className="px-2 py-0.5">
                    <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-[#063C38] text-[#D7FF4F] border border-[#D7FF4F]/30">
                      {String(row[2])}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between text-[10px] text-[#A6ADAD] pt-1 font-sans">
          <span>Sheet: {currentSheet.sheetName}</span>
          <span className="font-bold underline text-[#D7FF4F]">Click to Open Full Excel Report</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col rounded-2xl bg-[#050B0D] border border-[#063C38] shadow-2xl text-white overflow-hidden my-4">
      {/* Header */}
      <div className="bg-[#063C38] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-white border-b border-[#D7FF4F]/20">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#050B0D] border border-[#D7FF4F]/30 flex items-center justify-center shadow-inner">
            <FileSpreadsheet className="w-4 h-4 text-[#D7FF4F]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-extrabold tracking-widest text-[#D7FF4F] bg-[#050B0D]/70 px-2 py-0.5 rounded">
                Microsoft Excel &amp; PDF Audit
              </span>
              <span className="text-[11px] text-[#A6ADAD] font-mono">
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
            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#050B0D] hover:bg-[#092B2B] text-white border border-white/25 hover:border-[#D7FF4F] transition-all flex items-center gap-1.5 shadow-md active:scale-95 cursor-pointer"
            title="Open Any2Digital website (https://any2digital.com/)"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#D7FF4F]" />
            <span>Visit Any2Digital.com</span>
          </a>

          <button
            type="button"
            onClick={() => downloadAuditPdf(data.fileName, 'https://any2digital.com/', data)}
            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#D7FF4F] hover:bg-[#c5f035] text-[#050B0D] transition-all flex items-center gap-1.5 shadow-md active:scale-95 cursor-pointer"
            title="Download full executive PDF Audit Report"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Download PDF Report</span>
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-[#050B0D] hover:bg-[#D7FF4F] transition-all flex items-center gap-1.5 shadow-sm active:scale-95 cursor-pointer"
            title="Download active sheet as CSV/Excel"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Excel (CSV)</span>
          </button>

          <button
            type="button"
            onClick={() => setIsEditing(!isEditing)}
            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#092B2B] hover:bg-[#050B0D] text-white border border-white/20 transition-all flex items-center gap-1.5 active:scale-95 cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5 text-[#D7FF4F]" />
            <span>{isEditing ? 'Close Editor' : 'Paste / Add Data'}</span>
          </button>

          {onUploadImageClick && (
            <button
              type="button"
              onClick={onUploadImageClick}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#092B2B] hover:bg-[#050B0D] text-white border border-white/20 transition-all flex items-center gap-1.5 active:scale-95 cursor-pointer"
              title="Upload your Excel sheet screenshot"
            >
              <Upload className="w-3.5 h-3.5 text-[#D7FF4F]" />
              <span>Upload Image</span>
            </button>
          )}
        </div>
      </div>

      {/* Sheet Tabs Bar */}
      {availableSheets.length > 1 && (
        <div className="bg-[#092B2B] px-3 pt-2 pb-0 border-b border-[#063C38] flex items-center gap-1.5 overflow-x-auto select-none">
          {availableSheets.map((s, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveSheetIndex(idx)}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-t-lg transition-all flex items-center gap-1.5 border-t border-x cursor-pointer ${
                activeSheetIndex === idx
                  ? 'bg-[#050B0D] text-[#D7FF4F] border-[#063C38] shadow-sm'
                  : 'bg-transparent text-[#A6ADAD] border-transparent hover:text-white hover:bg-[#063C38]/50'
              }`}
            >
              <FileSpreadsheet className={`w-3.5 h-3.5 ${activeSheetIndex === idx ? 'text-[#D7FF4F]' : 'text-[#A6ADAD]'}`} />
              <span>{s.sheetName}</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#063C38] text-[#D7FF4F] tabular-nums">
                {s.rows.length}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Search & Formula Bar */}
      <div className="bg-[#050B0D] px-4 py-2 border-b border-[#063C38] flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="text-[#D7FF4F] font-bold select-none">A1</span>
          <span className="text-[#063C38] select-none">|</span>
          <span className="text-[#D7FF4F] font-semibold select-none italic text-[11px]">fx</span>
          <span className="text-[#A6ADAD] text-[11px] truncate max-w-sm sm:max-w-md">
            =VLOOKUP("Any2Digital", SEO_Audit_Master!A:E, 4, FALSE)
          </span>
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[#D7FF4F] absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search rows or keywords..."
            className="pl-8 pr-3 py-1 text-xs rounded-md bg-[#092B2B] border border-[#063C38] text-white placeholder-[#A6ADAD]/60 focus:outline-none focus:border-[#D7FF4F]"
          />
        </div>
      </div>

      {/* Stats Summary Bar */}
      {data.summary && (
        <div className="bg-[#092B2B]/50 px-4 py-2 border-b border-[#063C38] grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="p-1.5 rounded-lg bg-[#050B0D] border border-[#063C38]">
            <p className="text-[10px] text-[#A6ADAD] uppercase font-semibold">Audited Areas</p>
            <p className="text-base font-extrabold text-white tabular-nums">{data.summary.totalUrls}</p>
          </div>
          <div className="p-1.5 rounded-lg bg-[#050B0D] border border-[#063C38]">
            <p className="text-[10px] text-[#A6ADAD] uppercase font-semibold">Audit Health</p>
            <p className="text-base font-extrabold text-[#D7FF4F] tabular-nums">{data.summary.healthScore}%</p>
          </div>
          <div className="p-1.5 rounded-lg bg-[#050B0D] border border-[#063C38]">
            <p className="text-[10px] text-[#A6ADAD] uppercase font-semibold">Passed &amp; Valid</p>
            <p className="text-base font-extrabold text-white tabular-nums">{data.summary.passedChecks}</p>
          </div>
          <div className="p-1.5 rounded-lg bg-[#050B0D] border border-[#063C38]">
            <p className="text-[10px] text-[#A6ADAD] uppercase font-semibold">Action Items</p>
            <p className="text-base font-extrabold text-[#D7FF4F] tabular-nums">{data.summary.criticalErrorsResolved}</p>
          </div>
        </div>
      )}

      {/* Paste / Add Data Panel */}
      {isEditing && (
        <div className="p-4 bg-[#092B2B] border-b border-[#063C38] animate-in fade-in duration-200 text-left">
          <div className="flex items-center justify-between mb-2">
            <h5 className="text-xs font-bold text-[#D7FF4F] uppercase tracking-wider flex items-center gap-1.5">
              <Plus className="w-3.5 h-3.5" />
              <span>Paste from Excel or Google Sheets (Tab or Comma Separated)</span>
            </h5>
            <span className="text-[10px] text-[#A6ADAD]">
              Copy cells in Excel (Ctrl+C) and paste below (Ctrl+V)
            </span>
          </div>

          <textarea
            rows={4}
            value={pasteText}
            onChange={(e) => setPasteText(e.target.value)}
            placeholder={`Example:\nArea\tFinding / Observation\tPriority\tRecommended Action\tStatus\nSite Positioning\tClear digital marketing agency positioning\tLow\tKeep homepage focused on India\tReview`}
            className="w-full p-2.5 rounded-xl bg-[#050B0D] border border-[#063C38] text-white placeholder-[#A6ADAD]/60 font-mono text-xs focus:outline-none focus:border-[#D7FF4F] resize-y"
          />

          <div className="flex flex-wrap items-center justify-between gap-2 mt-2.5">
            <div className="flex items-center gap-2 text-xs">
              <input
                type="text"
                value={editFileName}
                onChange={(e) => setEditFileName(e.target.value)}
                placeholder="File name (e.g. Any2Digital_SEO_Audit.xlsx)"
                className="px-2.5 py-1 rounded bg-[#050B0D] border border-[#063C38] text-white text-xs"
              />
              <input
                type="text"
                value={editSheetName}
                onChange={(e) => setEditSheetName(e.target.value)}
                placeholder="Sheet tab name"
                className="px-2.5 py-1 rounded bg-[#050B0D] border border-[#063C38] text-white text-xs"
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-3 py-1 rounded-lg text-xs font-semibold bg-[#050B0D] text-[#A6ADAD] hover:text-white border border-[#063C38]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleApplyPastedData}
                disabled={!pasteText.trim()}
                className="px-4 py-1.5 rounded-lg text-xs font-bold bg-[#D7FF4F] hover:bg-[#c5f035] text-[#050B0D] shadow-md transition-all disabled:opacity-50 cursor-pointer"
              >
                Apply Excel Data
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Grid View */}
      <div className="overflow-x-auto max-h-96 sm:max-h-[460px] overflow-y-auto">
        <table className="w-full text-left border-collapse font-sans text-xs">
          <thead className="bg-[#092B2B] text-[#D7FF4F] font-mono sticky top-0 z-10 select-none shadow-sm">
            <tr className="border-b border-[#063C38]">
              <th className="px-3 py-2 w-10 text-center bg-[#063C38] border-r border-[#063C38] text-[10px] text-[#D7FF4F] font-bold">
                ◢
              </th>
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  className="px-3 py-2 border-r border-[#063C38] min-w-[130px] font-semibold text-white"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-bold text-white text-xs">{col}</span>
                    <span className="text-[10px] text-[#D7FF4F] font-mono font-normal">
                      [{getColLetter(idx)}]
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#063C38]/50 text-[11px] sm:text-xs">
            {filteredRows.map((row, rIdx) => {
              const rowNum = rIdx + 1;
              return (
                <tr
                  key={rIdx}
                  className="hover:bg-[#092B2B]/55 transition-colors group/row"
                >
                  <td className="px-3 py-2 text-center font-bold bg-[#092B2B]/40 text-[#A6ADAD] border-r border-[#063C38] select-none group-hover/row:text-[#D7FF4F] font-mono tabular-nums">
                    {rowNum}
                  </td>

                  {row.map((cell, cIdx) => {
                    const strVal = String(cell);
                    const colName = columns[cIdx] || '';

                    if (colName.toLowerCase() === 'priority') {
                      let badgeColor = 'bg-[#092B2B] text-[#A6ADAD] border-[#063C38]';
                      if (strVal === 'Critical') badgeColor = 'bg-rose-950/80 text-rose-300 border-rose-500/60 font-black';
                      else if (strVal === 'High') badgeColor = 'bg-amber-950/80 text-amber-300 border-amber-500/60 font-bold';
                      else if (strVal === 'Medium') badgeColor = 'bg-[#063C38] text-white border-[#D7FF4F]/25';
                      else if (strVal === 'Low') badgeColor = 'bg-[#063C38] text-[#D7FF4F] border-[#D7FF4F]/40';

                      return (
                        <td key={cIdx} className="px-3 py-2 border-r border-[#063C38]/40 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded text-[10px] border ${badgeColor}`}>
                            {strVal}
                          </span>
                        </td>
                      );
                    }

                    if (colName.toLowerCase() === 'status') {
                      let statusBadge = 'bg-[#092B2B] text-[#A6ADAD]';
                      if (strVal === 'Fix') statusBadge = 'bg-rose-950/80 text-rose-300 border border-rose-500/50 font-bold';
                      else if (strVal === 'Review') statusBadge = 'bg-[#092B2B] text-white border border-[#063C38]';
                      else if (strVal === 'Improve') statusBadge = 'bg-[#063C38] text-white border border-[#D7FF4F]/25';
                      else if (strVal === 'Verify') statusBadge = 'bg-amber-950/80 text-amber-300 border border-amber-500/50';
                      else if (strVal === 'Priority') statusBadge = 'bg-[#D7FF4F]/15 text-[#D7FF4F] border border-[#D7FF4F]/40 font-bold';

                      return (
                        <td key={cIdx} className="px-3 py-2 border-r border-[#063C38]/40 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded text-[10px] ${statusBadge}`}>
                            {strVal}
                          </span>
                        </td>
                      );
                    }

                    if (cIdx === 0) {
                      return (
                        <td key={cIdx} className="px-3 py-2 border-r border-[#063C38]/40 font-bold text-white whitespace-nowrap">
                          {strVal}
                        </td>
                      );
                    }

                    return (
                      <td
                        key={cIdx}
                        className="px-3 py-2 border-r border-[#063C38]/40 text-[#A6ADAD] leading-relaxed min-w-[200px]"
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

      {/* Footer */}
      <div className="bg-[#092B2B] px-4 py-2 border-t border-[#063C38] flex flex-wrap items-center justify-between gap-3 text-xs text-[#A6ADAD] font-sans">
        <div className="flex items-center gap-2">
          <div className="px-3 py-1 rounded bg-[#063C38] text-[#D7FF4F] font-bold text-[11px] shadow-sm flex items-center gap-1.5">
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>{currentSheet.sheetName}</span>
          </div>
          <span className="text-[#A6ADAD] text-[11px] font-mono tabular-nums">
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
