import styles from "../auth.module.css";

export function BrandPanel() {
  return (
    <section className={styles.brandPanel} aria-label="PayMe">
      <svg
        className={styles.brandArtwork}
        viewBox="0 0 976 1117"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <mask
            id="brand-art-mask"
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="976"
            height="1117"
            style={{ maskType: "luminance" }}
          >
            <rect width="976" height="1117" fill="white" />
            <path
              d="M 465 -45 C 300 20 130 95 135 210 C 140 300 255 385 365 500 C 510 655 480 855 295 1000 C 230 1055 185 1100 125 1160"
              fill="none"
              stroke="black"
              strokeLinecap="round"
              strokeWidth="50"
            />
          </mask>
        </defs>
        <g mask="url(#brand-art-mask)">
          <polygon
            points="0,0 976,0 435,1117 0,1117"
            fill="var(--color-lime)"
          />
          <polygon
            points="455,0 976,0 435,1117 130,1117"
            fill="var(--color-lime)"
          />
        </g>
      </svg>
      <div className={styles.brandWordmark}>PayMe</div>
    </section>
  );
}
