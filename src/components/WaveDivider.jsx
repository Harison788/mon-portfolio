export default function WaveDivider({ flip = false }) {
  return (
    <div className={`wave-divider ${flip ? "wave-divider--flip" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path
          d="M0,60 C240,120 480,0 720,60 C960,120 1200,0 1440,60 L1440,120 L0,120 Z"
          fill="var(--primary-glow)"
        />
        <path
          d="M0,80 C360,20 720,100 1080,40 C1260,10 1380,60 1440,80 L1440,120 L0,120 Z"
          fill="var(--accent-soft)"
        />
      </svg>
    </div>
  );
}
