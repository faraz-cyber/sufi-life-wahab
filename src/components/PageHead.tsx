import type { ReactNode } from 'react';
import { useTitle } from '../lib/useTitle';

export default function PageHead({ title, sub, kicker, children }: { title: string; sub?: string; kicker?: string; children?: ReactNode }) {
  useTitle(title);
  return (
    <section className="wrap page-head">
      {children}
      {kicker && <p className="kicker">{kicker}</p>}
      <h1>{title}</h1>
      {sub && <p className="sub">{sub}</p>}
    </section>
  );
}
