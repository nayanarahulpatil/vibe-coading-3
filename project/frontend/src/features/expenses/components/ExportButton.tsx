import React, { useState, useEffect } from 'react';
import { exportCSV } from '../services/storage';

export const ExportButton: React.FC = () => {
  const [isExporting, setIsExporting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Auto-dismiss error toast
  useEffect(() => {
    if (errorMsg) {
      const timer = setTimeout(() => {
        setErrorMsg(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [errorMsg]);

  const handleExport = () => {
    setIsExporting(true);
    setErrorMsg(null);

    // Limit trigger transition latency
    setTimeout(() => {
      try {
        exportCSV();
      } catch (err: any) {
        setErrorMsg(err.message || 'No expenses to export.');
      } finally {
        setIsExporting(false);
      }
    }, 100); // Small timeout to allow loader rendering
  };

  return (
    <div style={{ position: 'relative' }}>
      <button
        type="button"
        id="btn-export-csv"
        onClick={handleExport}
        disabled={isExporting}
        style={{
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '8px',
          color: 'hsl(var(--text-main))',
          padding: '0.6rem 1.2rem',
          fontSize: '0.9rem',
          fontWeight: 600,
          fontFamily: "'Outfit', sans-serif",
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          transition: 'background-color 0.2s, border-color 0.2s, transform 0.15s',
          outline: 'none',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        }}
        onMouseDown={(e) => {
          e.currentTarget.style.transform = 'scale(0.97)';
        }}
        onMouseUp={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        {isExporting ? 'Exporting...' : 'Export CSV'}
      </button>

      {/* Error notification alert toast */}
      {errorMsg && (
        <div
          className="alert-toast error"
          id="export-alert"
          style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            background: 'hsl(var(--bg-surface))',
            borderLeft: '4px solid hsl(var(--status-error))',
            padding: '1rem 1.5rem',
            borderRadius: '8px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            zIndex: 1000,
          }}
        >
          <span className="alert-title" style={{ fontWeight: 600, color: 'hsl(var(--status-error))' }}>
            Error:
          </span>
          <span>{errorMsg}</span>
        </div>
      )}
    </div>
  );
};

export default ExportButton;
