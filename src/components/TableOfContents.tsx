'use client';

import {useEffect, useState} from 'react';
import {ListOrdered} from 'lucide-react';

interface TOCItem {
  id: string;
  title: string;
}

export function TableOfContents({items}: {items: TOCItem[]}) {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {rootMargin: '0px 0px -60% 0px'}
    );

    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
      setActiveId(id);
      window.history.pushState(null, '', `#${id}`);
    }
  }

  return (
    <nav className="toc-container" aria-label="Indice dei contenuti">
      <div className="toc-header">
        <ListOrdered size={16} aria-hidden="true" />
        <span>Indice dei capitoli</span>
      </div>
      <ol className="toc-list">
        {items.map((item, index) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id} className="toc-item">
              <a
                href={`#${item.id}`}
                className={`toc-link ${isActive ? 'is-active' : ''}`}
                onClick={(e) => handleClick(e, item.id)}
              >
                <span className="toc-num">{String(index + 1).padStart(2, '0')}.</span>
                <span>{item.title}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
