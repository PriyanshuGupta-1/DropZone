import { useMemo, useState } from "react";
import { Upload, Trash2, Share2, Download, RefreshCw, Copy } from "lucide-react";
import { getShareUrl } from "../api/client";

const MAX_FILE_SIZE_MB = Number(import.meta.env.VITE_MAX_FILE_SIZE_MB) || 50;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

function formatBytes(bytes = 0) {
  if (!bytes || bytes < 1024) return `${bytes || 0} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDateTime(value) {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function Workspace({
  files = [],
  loadingFiles = false,
  uploading = false,
  shareUrl = "",
  onRefresh,
  onUploadFile,
  onShare,
  onDelete,
  onCopyShareUrl,
}) {
  const [query, setQuery] = useState("");
  const [expiryHours, setExpiryHours] = useState(24);
  const [selectedFile, setSelectedFile] = useState(null);
  const [sizeError, setSizeError] = useState("");
  const [dragging, setDragging] = useState(false);

  const visibleFiles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return files;
    return files.filter((f) => f.originalName?.toLowerCase().includes(q));
  }, [files, query]);

  const handlePickFile = (file) => {
    if (!file) return;
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setSelectedFile(null);
      setSizeError(`File too large (${formatBytes(file.size)}). Max allowed size is ${MAX_FILE_SIZE_MB} MB.`);
      return;
    }
    setSizeError("");
    setSelectedFile(file);
  };

  const submitUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile || uploading) return;
    await onUploadFile(selectedFile, Number(expiryHours));
    setSelectedFile(null);
    setSizeError("");
  };

  return (
    <div className="stack">
      <form className="card" onSubmit={submitUpload}>
        <label
          className={`dropzone-box ${dragging ? "dragging" : ""}`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            if (e.dataTransfer.files?.[0]) handlePickFile(e.dataTransfer.files[0]);
          }}
        >
          <input
            type="file"
            style={{ display: "none" }}
            onChange={(e) => {
              if (e.target.files?.[0]) handlePickFile(e.target.files[0]);
              e.target.value = "";
            }}
          />
          <Upload size={24} color="#0f766e" />
          <div style={{ fontWeight: 600, fontSize: "1.02rem" }}>
            {selectedFile
              ? `${selectedFile.name} (${formatBytes(selectedFile.size)})`
              : "Choose any file or drag it here"}
          </div>
          <div style={{ fontSize: "0.84rem", color: "var(--muted)" }}>
            Max upload size: <strong>{MAX_FILE_SIZE_MB} MB</strong> · Default expiry: <strong>24h</strong>
          </div>
        </label>

        {sizeError && (
          <div className="notice notice-err" style={{ marginTop: 12, marginBottom: 0 }}>
            {sizeError}
          </div>
        )}

        <div
          style={{
            marginTop: 14,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.92rem" }}>
            <span>Expiry (hours):</span>
            <select
              className="select-expiry"
              value={expiryHours}
              onChange={(e) => setExpiryHours(e.target.value)}
            >
              <option value={1}>1h</option>
              <option value={6}>6h</option>
              <option value={24}>24h</option>
              <option value={168}>7d</option>
            </select>
          </label>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={!selectedFile || uploading}
          >
            {uploading ? "Uploading..." : "Start upload"}
          </button>
        </div>
      </form>

      {shareUrl && (
        <div className="notice notice-ok">
          <span>
            Share link: <code>{shareUrl}</code>
          </span>
          <button type="button" className="btn btn-sm" onClick={onCopyShareUrl}>
            <Copy size={14} /> Copy
          </button>
        </div>
      )}

      <div className="card">
        <div className="toolbar">
          <h2 style={{ margin: 0, fontSize: "1.14rem" }}>
            Your files ({visibleFiles.length})
          </h2>
          <div className="toolbar-right">
            <input
              type="text"
              className="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search files..."
            />
            <button
              type="button"
              className="btn btn-sm"
              onClick={onRefresh}
              disabled={loadingFiles}
            >
              <RefreshCw size={14} /> Refresh
            </button>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>File</th>
                <th>Size</th>
                <th>Status</th>
                <th>Expires</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {visibleFiles.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    style={{ textAlign: "center", color: "var(--muted)", padding: 24 }}
                  >
                    No files yet.
                  </td>
                </tr>
              ) : (
                visibleFiles.map((file) => {
                  const fileId = file.id || file._id;
                  const downloadHref = file.shareToken ? getShareUrl(file.shareToken) : "#";
                  const isExpired = file.status === "EXPIRED";

                  return (
                    <tr key={fileId}>
                      <td style={{ fontWeight: 600 }}>{file.originalName}</td>
                      <td className="num">{formatBytes(file.size ?? file.sizeBytes)}</td>
                      <td>
                        <span
                          className={`badge ${
                            file.status === "UPLOADED" ? "badge-uploaded" : "badge-pending"
                          }`}
                        >
                          {file.status}
                        </span>
                      </td>
                      <td className="num" style={{ color: "var(--muted)" }}>
                        {formatDateTime(file.expiresAt)}
                      </td>
                      <td>
                        <div className="actions-row">
                          <a
                            className="btn btn-sm"
                            href={downloadHref}
                            target="_blank"
                            rel="noreferrer"
                            aria-disabled={isExpired}
                            onClick={(e) => {
                              if (isExpired || !file.shareToken) e.preventDefault();
                            }}
                          >
                            <Download size={14} /> Download
                          </a>
                          <button
                            type="button"
                            className="btn btn-sm"
                            onClick={() => onShare(file)}
                            disabled={!file.shareToken}
                          >
                            <Share2 size={14} /> Share
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-danger"
                            onClick={() => onDelete(fileId)}
                          >
                            <Trash2 size={14} /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}