import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { UseFeedResult } from '../../hooks/useFeed';
import { useApp } from '../../store/AppContext';
import { FeedCard } from './FeedCard';

interface TouchInfo {
  x: number;
  y: number;
  time: number;
  canNext: boolean;
  canPrev: boolean;
}

export function FeedStage({ feed }: { feed: UseFeedResult }) {
  const { t, dir } = useApp();
  const { current, next, prev, index, total } = feed;

  const [direction, setDirection] = useState<'up' | 'down'>('up');
  const [dragY, setDragY] = useState(0);
  const dragYRef = useRef(0);
  const draggingRef = useRef(false);
  const touchRef = useRef<TouchInfo | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const hasPrevRef = useRef(feed.hasPrev);
  hasPrevRef.current = feed.hasPrev;

  const setDrag = useCallback((value: number) => {
    dragYRef.current = value;
    setDragY(value);
  }, []);

  const goNext = useCallback(() => {
    setDirection('up');
    setDrag(0);
    next();
  }, [next, setDrag]);

  const goPrev = useCallback(() => {
    setDirection('down');
    setDrag(0);
    prev();
  }, [prev, setDrag]);

  const nextRef = useRef(goNext);
  const prevRef = useRef(goPrev);
  nextRef.current = goNext;
  prevRef.current = goPrev;

  // Wheel navigation (non-passive so we can stop page bounce at card edges).
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    let accum = 0;
    let lastTs = 0;
    let lockUntil = 0;

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return; // never hijack pinch-zoom
      const now = performance.now();
      const target = event.target as HTMLElement | null;
      const scrollEl = target?.closest<HTMLElement>('[data-feed-scroll]') ?? null;
      const unit =
        event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? el.clientHeight : 1;
      const dy = event.deltaY * unit;
      if (Math.abs(dy) < 0.5) return;

      // Let inner reading content scroll natively until its edge.
      if (scrollEl) {
        const atBottom =
          scrollEl.scrollTop + scrollEl.clientHeight >= scrollEl.scrollHeight - 4;
        const atTop = scrollEl.scrollTop <= 4;
        if (dy > 0 && !atBottom) return;
        if (dy < 0 && !atTop) return;
      }

      event.preventDefault();
      if (now < lockUntil) return;

      if (now - lastTs > 180) accum = 0;
      lastTs = now;
      accum += dy;
      if (Math.abs(accum) < 30) return;

      if (window.getSelection()?.toString()) {
        accum = 0;
        return;
      }

      lockUntil = now + 700;
      if (accum > 0) nextRef.current();
      else prevRef.current();
      accum = 0;
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  // Keyboard navigation: arrows / PageUp / PageDown. Ignored while typing or selecting.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        target?.isContentEditable
      ) {
        return;
      }
      if (target?.closest('[role="dialog"], [role="alertdialog"], [role="menu"]')) return;
      if (
        event.key !== 'ArrowDown' &&
        event.key !== 'PageDown' &&
        event.key !== 'ArrowUp' &&
        event.key !== 'PageUp'
      ) {
        return;
      }
      if (window.getSelection()?.toString()) return;
      event.preventDefault();
      if (event.key === 'ArrowDown' || event.key === 'PageDown') nextRef.current();
      else prevRef.current();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1) {
      touchRef.current = null;
      return;
    }
    const target = event.target as HTMLElement;
    if (target.closest('button, a, input, textarea, select, [data-no-swipe]')) {
      touchRef.current = null;
      return;
    }
    if (window.getSelection()?.toString()) {
      touchRef.current = null;
      return;
    }
    const touch = event.touches[0];
    const scrollEl = (event.currentTarget as HTMLElement).querySelector<HTMLElement>(
      '[data-feed-scroll]',
    );
    let canNext = true;
    let canPrev = true;
    if (scrollEl) {
      canNext = scrollEl.scrollTop + scrollEl.clientHeight >= scrollEl.scrollHeight - 6;
      canPrev = scrollEl.scrollTop <= 6;
    }
    touchRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      time: Date.now(),
      canNext,
      canPrev,
    };
    draggingRef.current = true;
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    const info = touchRef.current;
    if (!info) return;
    const touch = event.touches[0];
    const dy = touch.clientY - info.y;
    const dx = touch.clientX - info.x;
    if (Math.abs(dx) > Math.abs(dy) * 1.2) {
      setDrag(0);
      return;
    }
    let offset = dy;
    // Rubber-band when the reading area can scroll or there is no previous card.
    if ((dy < 0 && !info.canNext) || (dy > 0 && !info.canPrev) || (dy > 0 && !hasPrevRef.current)) {
      offset = dy * 0.22;
    }
    const max = 140;
    offset = Math.max(-max, Math.min(max, offset));
    setDrag(offset);
  };

  const finishTouch = () => {
    const info = touchRef.current;
    touchRef.current = null;
    draggingRef.current = false;
    if (!info) {
      setDrag(0);
      return;
    }
    const dy = dragYRef.current;
    const elapsed = Date.now() - info.time;
    setDrag(0);
    if (window.getSelection()?.toString()) return;

    const pastThreshold = Math.abs(dy) > 68 || (Math.abs(dy) > 26 && elapsed < 250);
    if (!pastThreshold) return;

    if (dy < 0) {
      if (info.canNext) goNext();
    } else if (info.canPrev && hasPrevRef.current) {
      goPrev();
    }
  };

  if (!current) return null;

  const isDragging = dragY !== 0;

  return (
    <div
      ref={stageRef}
      dir={dir}
      className="relative mx-auto h-full w-full max-w-[720px] select-text"
      role="region"
      aria-roledescription="feed"
      aria-label={t('readingCard')}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={finishTouch}
      onTouchCancel={finishTouch}
    >
      <div
        key={current.id}
        className={`h-full w-full ${isDragging ? '' : direction === 'up' ? 'animate-card-in-up' : 'animate-card-in-down'}`}
        style={{
          transform: isDragging ? `translateY(${dragY}px)` : undefined,
          opacity: isDragging ? Math.max(0.76, 1 - Math.abs(dragY) / 620) : 1,
          transition: draggingRef.current ? 'none' : 'transform 170ms cubic-bezier(0.22, 1, 0.36, 1)',
          willChange: isDragging ? 'transform' : undefined,
        }}
      >
        <FeedCard card={current} onRequestNext={goNext} />
      </div>

      {/* Visible desktop navigation controls */}
      <div className="absolute -end-12 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-2.5 md:flex lg:-end-14">
        <button
          type="button"
          onClick={goPrev}
          disabled={!feed.hasPrev}
          aria-label={t('prevCard')}
          className="icon-btn"
        >
          <ChevronUp className="h-5 w-5" aria-hidden="true" />
        </button>
        <span className="text-[11px] font-semibold tabular-nums text-muted" aria-hidden="true">
          {index + 1} / {total}
        </span>
        <button
          type="button"
          onClick={goNext}
          disabled={total === 0}
          aria-label={t('nextCard')}
          className="icon-btn"
        >
          <ChevronDown className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
