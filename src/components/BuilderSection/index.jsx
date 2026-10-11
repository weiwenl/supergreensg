import { useEffect, useRef, useState } from 'react';
import * as styles from './BuilderSection.styles';

// A sticky header with the section name and its requirement status.
// A 1px sentinel above the header tells us when the header is stuck,
// so the shadow only appears when content is actually passing underneath.
export default function BuilderSection({ title, status, children }) {
  const sentinelRef = useRef(null);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(([entry]) => setStuck(!entry.isIntersecting), {
      threshold: 1,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <styles.Section>
      <styles.Sentinel ref={sentinelRef} aria-hidden="true" />
      <styles.Header $stuck={stuck}>
        <styles.Heading>{title}</styles.Heading>
        {status}
      </styles.Header>
      <styles.Items>{children}</styles.Items>
    </styles.Section>
  );
}
