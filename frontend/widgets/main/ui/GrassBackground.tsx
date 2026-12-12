import styles from './GrassBackground.module.css';

const colors = ['#dbeafe', '#bfdbfe', '#93c5fd', '#3b82f6', '#1d4ed8'];
const random = (seed: number) => Math.abs(Math.sin(seed * 61.7) * 3917.1) % 1;
const snowColors = ['#e3edfd', '#dbeafe', '#dbeafe', '#bfdbfe', '#93c5fd'];
const flakes = Array.from({ length: 60 }, (_, index) => {
  const position = Math.abs(Math.sin((index + 3) * 45.17) * 9301.37) % 1;
  const phase = Math.abs(Math.sin((index + 11) * 12.73) * 4521.91) % 1;
  const shade = Math.abs(Math.sin((index + 5) * 77.41) * 6131.29) % 1;
  const speed = Math.abs(Math.sin((index + 17) * 33.19) * 2711.53) % 1;
  const duration = 13 + speed * 9;

  return {
    side: position < 0.5 ? 'left' : 'right',
    position: `${(position < 0.5 ? position * 2 : (position - 0.5) * 2) * 100}%`,
    size: `${6 + Math.floor(shade * 3) * 2}px`,
    color: snowColors[Math.floor(shade * snowColors.length)],
    duration: `${duration}s`,
    delay: `${-phase * duration}s`,
    motion: ['fallA', 'fallB', 'fallC', 'fallD'][index % 4],
  };
});

const pile = Array.from({ length: 400 }, (_, index) => {
  const height = Math.max(
    1,
    Math.min(
      4,
      Math.round(
        1.6 +
          Math.sin(index * 0.21) * 1.1 +
          Math.sin(index * 0.07 + 1.3) * 0.9 +
          random(index + 2) -
          0.5,
      ),
    ),
  );
  return Array.from(
    { length: height },
    (_, row) =>
      colors[
        Math.min(
          4,
          row +
            (Math.abs(Math.sin((index * 7 + row + 1) * 19.3) * 7131.7) % 1 <
            0.55
              ? 0
              : 1),
        )
      ],
  );
});

export function GrassBackground() {
  return (
    <div className={styles.background} aria-hidden="true">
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
