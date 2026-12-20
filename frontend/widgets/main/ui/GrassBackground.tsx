import { flakes, pile } from '../model/grass-background';
import styles from './GrassBackground.module.css';
import { SnowfallSpeed } from './SnowfallSpeed';

export function GrassBackground() {
  return (
    <div className={styles.background} aria-hidden="true">
      <SnowfallSpeed />
      {(['left', 'right'] as const).map((side) => (
        <div key={side} className={`${styles.snowSide} ${styles[side]}`}>
          {flakes
            .filter((flake) => flake.side === side)
            .map((flake, index) => (
              <span
                key={index}
                className={`${styles.flake} ${styles[flake.motion]}`}
                style={{
                  left: flake.position,
                  width: flake.size,
                  height: flake.size,
                  backgroundColor: flake.color,
                  animationDuration: flake.duration,
                  animationDelay: flake.delay,
                }}
                data-snow-duration={Number.parseFloat(flake.duration)}
                data-snow-delay={Number.parseFloat(flake.delay)}
              />
            ))}
        </div>
      ))}
      <div className={styles.pile}>
        {pile.map((cells, index) => (
          <div key={index} className={styles.column}>
            {cells.map((color, row) => (
              <span key={row} style={{ backgroundColor: color }} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
