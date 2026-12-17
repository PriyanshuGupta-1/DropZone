import { ArrowLeft, Lock, Mail, User } from "lucide-react";
import { LeftUploadGraphic, RightShareGraphic } from "./Visuals";

export default function AuthView({
  mode,
  setMode,
  onBack,
  name,
  setName,
  email,
  setEmail,
  password,
  setPassword,
  loading,
  error,
  onSubmit,
}) {
  const isRegister = mode === "register";

  return (
    <div className="auth-stage">
      {/* Left side: File sharing & expiry info card */}
      <div className="card side-card side-card-left">
        <RightShareGraphic />
        <h3>Share token &amp; time limit</h3>
        <p>Generate time-bound share links and let files expire cleanly on schedule.</p>
        <div className="side-foot">
          <span>Token Share</span>
          <span>Auto Expiry</span>
        </div>
      </div>

      {/* Center: Extended Sign in / Create account card reaching page bottom */}
      <div className="card auth-card auth-card-extended">
        <button type="button" className="link-back" onClick={onBack}>
          <ArrowLeft size={14} /> Back to overview box
        </button>

        <div className="auth-head">
          <span className="eyebrow">Account Access</span>
          <h1>{isRegister ? "Create your account" : "Sign in to DropZone"}</h1>
          <p>
            {isRegister
              ? "Register to upload any file and generate shareable download links."
              : "Sign in to open your files workspace and manage transfers."}
          </p>
        </div>

        <div className="tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={!isRegister}
            className={`tab-btn ${!isRegister ? "active" : ""}`}
            onClick={() => setMode("login")}
          >
            Sign in
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isRegister}
            className={`tab-btn ${isRegister ? "active" : ""}`}
            onClick={() => setMode("register")}
          >
            Create account
          </button>
        </div>

        {error && (
          <div className="notice notice-err" style={{ marginBottom: 12 }}>
            {error}
          </div>
        )}

        <form onSubmit={onSubmit} className="auth-form-grow">
          {isRegister && (
            <div className="field">
              <label htmlFor="dz-name">Full name</label>
              <div className="input-icon-wrap">
                <User size={15} />
                <input
                  id="dz-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Priyanshu Gupta"
                />
              </div>
            </div>
          )}

          <div className="field">
            <label htmlFor="dz-email">Email address</label>
            <div className="input-icon-wrap">
              <Mail size={15} />
              <input
                id="dz-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="dz-password">Password</label>
            <div className="input-icon-wrap">
              <Lock size={15} />
              <input
                id="dz-password"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="auth-submit-bottom">
            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? "Please wait..." : isRegister ? "Create account" : "Sign in"}
            </button>
          </div>
        </form>
      </div>

      {/* Bottom-right staggered card */}
      <div className="card side-card side-card-bottom-right">
        <LeftUploadGraphic />
        <h3>Direct disk storage</h3>
        <p>Upload any file type straight to local storage without cloud fees.</p>
        <div className="side-foot">
          <span>Any File</span>
          <span>Instant Link</span>
        </div>
      </div>
    </div>
  );
}