import { ArrowRight, Clock, FolderUp, Link2, ShieldCheck } from "lucide-react";
import { LeftUploadGraphic, RightShareGraphic } from "./Visuals";

export default function LandingView({ onGoAuth }) {
  return (
    <section className="landing-stage">
      <div className="card landing-hero-card">
        <span className="eyebrow">Direct Transfer Platform</span>
        <h1>Move files cleanly with DropZone.</h1>
        <p>
          Upload files up to 50 MB directly to local disk storage, set controlled expiry
          windows from 1 hour to 7 days, and share instant download links with automatic
          cleanup.
        </p>

        <div className="landing-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onGoAuth("register")}
          >
            Get started <ArrowRight size={15} />
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => onGoAuth("login")}
          >
            Sign in
          </button>
        </div>

        <div className="landing-highlights">
          <div className="highlight-tile">
            <FolderUp size={17} />
            <div>
              <strong>50 MB Direct Upload</strong>
              <span>Multipart stream straight to disk</span>
            </div>
          </div>
          <div className="highlight-tile">
            <Link2 size={17} />
            <div>
              <strong>Token Share Links</strong>
              <span>Instant copy &amp; direct download</span>
            </div>
          </div>
          <div className="highlight-tile">
            <Clock size={17} />
            <div>
              <strong>Auto Expiry Cleanup</strong>
              <span>1h, 6h, 24h &amp; 7d schedules</span>
            </div>
          </div>
          <div className="highlight-tile">
            <ShieldCheck size={17} />
            <div>
              <strong>Owner Controls</strong>
              <span>Search, refresh &amp; instant delete</span>
            </div>
          </div>
        </div>
      </div>

      <div className="landing-side-stack">
        <div className="card side-card">
          <RightShareGraphic />
          <h3>Expiring share links</h3>
          <p>Every upload gets a unique token link that expires on schedule and frees disk space.</p>
          <div className="side-foot">
            <span>Token URL</span>
            <span>Auto Cleanup</span>
          </div>
        </div>

        <div className="card side-card">
          <LeftUploadGraphic />
          <h3>Simple workspace</h3>
          <p>Drag and drop files, pick an expiry window, and manage your active transfers in one table.</p>
          <div className="side-foot">
            <span>Up to 50 MB</span>
            <span>Default 24h</span>
          </div>
        </div>
      </div>
    </section>
  );
}