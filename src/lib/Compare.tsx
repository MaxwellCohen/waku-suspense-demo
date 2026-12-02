import type { ReactNode } from 'react';

export function Compare({
  left,
  right,
  leftTitle = 'Stock React (simulated)',
  rightTitle = 'With PR #33',
}: {
  left: ReactNode;
  right: ReactNode;
  leftTitle?: string;
  rightTitle?: string;
}) {
  return (
    <div className="compare">
      <section className="col before">
        <h3>{leftTitle}</h3>
        {left}
      </section>
      <section className="col after">
        <h3>{rightTitle}</h3>
        {right}
      </section>
    </div>
  );
}
