import { useCallback, useEffect, useState } from "react";
import {
  authApi,
  clearToken,
  filesApi,
  getShareUrl,
  setToken,
} from "./api/client";
import Topbar from "./components/Topbar";
import LandingView from "./components/LandingView";
import AuthView from "./components/AuthView";
import Workspace from "./components/Workspace";

export default function App() {
  const [view, setView] = useState("auth");  
  const [authMode, setAuthMode] = useState("login");  

  const [user, setUser] = useState(null);
  const [checkingSession, setCheckingSession] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [files, setFiles] = useState([]);
  const [loadingFiles, setLoadingFiles] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [shareUrl, setShareUrl] = useState("");

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadFiles = useCallback(async () => {
    setLoadingFiles(true);
    try {
      const data = await filesApi.list();
      setFiles(Array.isArray(data?.files) ? data.files : []);
    } catch (err) {
      setError(err.message || "Failed to load files");
    } finally {
      setLoadingFiles(false);
    }
  }, []);

  useEffect(() => {
     
    clearToken();
    setUser(null);
    setView("auth");
    setCheckingSession(false);
  }, []);

  const handleGoAuth = (mode = "login") => {
    setError("");
    setNotice("");
    setAuthMode(mode);
    setView("auth");
  };

  const handleLogoClick = () => {
    setError("");
    setNotice("");
    setView(user ? "workspace" : "landing");
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setNotice("");
    setAuthLoading(true);
    try {
      const data =
        authMode === "register"
          ? await authApi.register({ name, email, password })
          : await authApi.login({ email, password });

      if (data?.token) setToken(data.token);
      setUser(data?.user || null);
      setPassword("");
      setView("workspace");
      setNotice(authMode === "register" ? "Account created." : "Signed in.");
      await loadFiles();
    } catch (err) {
      setError(err.message || "Authentication failed");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    clearToken();
    setUser(null);
    setFiles([]);
    setShareUrl("");
    setError("");
    setNotice("");
    setView("auth");
  };

  const handleUploadFile = async (file, expiryHours = 24) => {
    setError("");
    setNotice("");
    setUploading(true);
    try {
      const created = await filesApi.upload(file, expiryHours);
      if (created?.shareToken) {
        setShareUrl(getShareUrl(created.shareToken));
      }
      setNotice(`Uploaded "${created?.originalName || file.name}".`);
      await loadFiles();
    } catch (err) {
      setError(err.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleShare = async (file) => {
    if (!file?.shareToken) return;
    const url = getShareUrl(file.shareToken);
    setShareUrl(url);
    try {
      await navigator.clipboard.writeText(url);
      setNotice("Share link copied to clipboard.");
    } catch {
      setNotice("Share link ready below.");
    }
  };

  const handleCopyShareUrl = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setNotice("Share link copied to clipboard.");
    } catch {
      setError("Could not copy automatically; copy from the box above.");
    }
  };

  const handleDelete = async (id) => {
    if (!id) return;
    setError("");
    setNotice("");
    try {
      await filesApi.deleteFile(id);
      setFiles((prev) => prev.filter((f) => (f.id || f._id) !== id));
      setNotice("File deleted.");
    } catch (err) {
      setError(err.message || "Failed to delete file");
    }
  };

  return (
    <div className="app-shell">
      <Topbar user={user} onLogout={handleLogout} onLogoClick={handleLogoClick} />

      {error && view !== "auth" && <div className="notice notice-err">{error}</div>}
      {notice && <div className="notice notice-ok">{notice}</div>}

      {checkingSession ? (
        <div className="card" style={{ padding: 24 }}>
          Checking session...
        </div>
      ) : view === "workspace" && user ? (
        <Workspace
          files={files}
          loadingFiles={loadingFiles}
          uploading={uploading}
          shareUrl={shareUrl}
          onRefresh={loadFiles}
          onUploadFile={handleUploadFile}
          onShare={handleShare}
          onDelete={handleDelete}
          onCopyShareUrl={handleCopyShareUrl}
        />
      ) : view === "auth" ? (
        <AuthView
          mode={authMode}
          setMode={setAuthMode}
          onBack={() => {
            setError("");
            setView("landing");
          }}
          name={name}
          setName={setName}
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          loading={authLoading}
          error={error}
          onSubmit={handleAuthSubmit}
        />
      ) : (
        <LandingView onGoAuth={handleGoAuth} />
      )}
    </div>
  );
}