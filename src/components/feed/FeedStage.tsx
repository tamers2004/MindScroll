import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReadingCard } from '../../types';
import type { UseFeedResult } from '../../hooks/useFeed';
import { useApp } from '../../store/AppContext';
import { FeedCard, type FeedCardNav } from './FeedCard';

interface GestureInfo {
  pointerId: number;
  startX: number;
  startY: number;
  time: number;
  /** null until the gesture is clearly horizontal or vertical. */
  axis: 'x' | 'y' | null;
  canNext: boolean;
  canPrev: boolean;
}

const AXIS_LOCK_PX = 8;
const SWIPE_DISTANCE_PX = 68;
const SWIPE_VELOCITY_PX = 26;
const SWIPE_VELOCITY_MS = 260;
const SNAP_TRANSITION =
  'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms cubic-bezier(0.22, 1, 0.36, 1)';

interface FeedCardPaneProps {
  card: ReadingCard;
  enter: 'next' | 'prev';
  dragX: number;
  dragging: boolean;
  nav: FeedCardNav;
  onRequestNext: () => void;
}

/**
 * Keyed by card id so the subtle enter animation runs only when the card
 * changes. Once a horizontal drag starts (or the entry animation ends), the
 * wrapper falls back to inline transforms so dragging stays 1:1 with the finger.
 */
function FeedCardPane({
  card,
  enter,
  dragX,
  dragging,
  nav,
  onRequestNext,
}: FeedCardPaneProps) {
  const [entering, setEntering] = useState(true);

  useEffect(() => {
    if (dragging) setEntering(false);
  }, [dragging]);

  const enterClass = entering
    ? enter === 'next'
      ? 'animate-card-in-next'
      : 'animate-card-in-prev'
    : '';

  return (
    <div
      className={`h-full w-full ${dragging ? '' : enterClass}`}
      onAnimationEnd={() => setEntering(false)}
      style={{
        transform: dragX !== 0 ? `translate3d(${dragX}px, 0, 0)` : undefined,
        opacity: dragX !== 0 ? Math.max(0.82, 1 - Math.abs(dragX) / 900) : 1,
        transition: dragging ? 'none' : SNAP_TRANSITION,
        willChange: dragging ? 'transform' : undefined,
      }}
    >
      <FeedCard card={card} onRequestNext={onRequestNext} nav={nav} />
    </div>
  );
}

export function FeedStage({ feed }: { feed: UseFeedResult }) {
  const { t, dir } = useApp();
  const { current, next, prev, index, total } = feed;

  const [enterFrom, setEnterFrom] = useState<'next' | 'prev'>('next');
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragXRef = useRef(0);
  const gestureRef = useRef<GestureInfo | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const hasPrevRef = useRef(feed.hasPrev);
  const hasNextRef = useRef(feed.hasNext);
  hasPrevRef.current = feed.hasPrev;
  hasNextRef.current = feed.hasNext;

  const setOffset = useCallback((value: number) => {
    dragXRef.current = value;
    setDragX(value);
  }, []);

  const goNext = useCallback(() => {
    setEnterFrom('next');
    setDragging(false);
    setOffset(0);
    next();
  }, [next, setOffset]);

  const goPrev = useCallback(() => {
    setEnterFrom('prev');
    setDragging(false);
    setOffset(0);
    prev();
  }, [prev, setOffset]);

  const nextRef = useRef(goNext);
  const prevRef = useRef(goPrev);
  nextRef.current = goNext;
  prevRef.current = goPrev;

  // Mouse wheel / trackpad: only scroll the current card's reading area.
  // If the pointer is over the fixed header, rail or footer, forward the
  // vertical delta to the card's scroll container. Never change cards.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return; // never hijack pinch-zoom
      const target = event.target;
      if (target instanceof Element && target.closest('[data-feed-scroll]')) {
        // Let the reading area scroll natively (it has overscroll-contain).
        return;
      }
      const scrollEl = el.querySelector<HTMLElement>('[data-feed-scroll]');
      if (!scrollEl) return;
      const unit =
        event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? scrollEl.clientHeight : 1;
      const dy = event.deltaY * unit;
      if (Math.abs(dy) < 0.5) return;
      event.preventDefault();
      scrollEl.scrollTop += dy;
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  // Keyboard: only horizontal arrows switch cards (vertical arrows scroll the
  // card's reading area natively). Ignored while typing or selecting text.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey
      ) {
        return;
      }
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
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      if (window.getSelection()?.toString()) return;

      // In LTR, right is forward; in RTL, left is forward.
      const forwardKey = dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
      event.preventDefault();
      if (event.key === forwardKey) {
        if (hasNextRef.current) nextRef.current();
      } else if (hasPrevRef.current) {
        prevRef.current();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dir]);

  const cancelDrag = useCallback(
    (pointerId?: number) => {
      const gesture = gestureRef.current;
      if (!gesture) return;
      if (pointerId !== undefined && gesture.pointerId !== pointerId) return;
      gestureRef.current = null;
      setDragging(false);
      setOffset(0);
    },
    [setOffset],
  );

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    // Horizontal swipe is touch-only. Mouse/pen keep native text selection.
    if (event.pointerType !== 'touch') return;
    if (gestureRef.current) return;
    const target = event.target as HTMLElement;
    if (target.closest('button, a, input, textarea, select, [data-no-swipe]')) return;
    if (window.getSelection()?.toString()) return;

    gestureRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      time: performance.now(),
      axis: null,
      canNext: hasNextRef.current,
      canPrev: hasPrevRef.current,
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const gesture = gestureRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;

    const dx = event.clientX - gesture.startX;
    const dy = event.clientY - gesture.startY;

    if (!gesture.axis) {
      const absX = Math.abs(dx);
      const absY = Math.abs(dy);
      if (absX < AXIS_LOCK_PX && absY < AXIS_LOCK_PX) return;
      if (absY >= absX || window.getSelection()?.toString()) {
        // Vertical reading scroll (or text selection): hand off to the browser
        // and ignore the rest of this gesture.
        gestureRef.current = null;
        setDragging(false);
        setOffset(0);
        return;
      }
      gesture.axis = 'x';
      setDragging(true);
    }

    if (gesture.axis !== 'x') return;
    if (window.getSelection()?.toString()) {
      cancelDrag(event.pointerId);
      return;
    }

    const canMove = (dx < 0 && gesture.canNext) || (dx > 0 && gesture.canPrev);
    const stageWidth = stageRef.current?.clientWidth ?? 360;
    const limit = Math.max(96, Math.min(180, stageWidth * 0.42));
    // Rubber-band gently at the first card / when no move is possible.
    const offset = canMove ? dx : dx * 0.22;
    setOffset(Math.max(-limit, Math.min(limit, offset)));
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const gesture = gestureRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    gestureRef.current = null;

    const wasHorizontal = gesture.axis === 'x';
    const dx = dragXRef.current;
    const elapsed = performance.now() - gesture.time;
    setDragging(false);
    setOffset(0);
    if (!wasHorizontal) return;
    if (window.getSelection()?.toString()) return;

    const absDx = Math.abs(dx);
    const passed =
      absDx >= SWIPE_DISTANCE_PX ||
      (absDx >= SWIPE_VELOCITY_PX && elapsed <= SWIPE_VELOCITY_MS);
    if (!passed) return;

    // Right-to-left swipe (dx < 0) opens the next card.
    // Left-to-right swipe (dx > 0) returns to the previous card.
    if (dx < 0) {
      if (gesture.canNext) goNext();
    } else if (gesture.canPrev) {
      goPrev();
    }
  };

  const handlePointerCancel = (event: React.PointerEvent<HTMLDivElement>) => {
    cancelDrag(event.pointerId);
  };

  const handleContextMenu = () => {
    // A long-press may start text selection or open the context menu; never let
    // that turn into a swipe.
    cancelDrag();
  };

  if (!current) return null;

  const nav: FeedCardNav = {
    index,
    total,
    hasPrev: feed.hasPrev,
    hasNext: feed.hasNext,
    onPrev: goPrev,
    onNext: goNext,
  };

  return (
    <div
      ref={stageRef}
      dir={dir}
      className="relative mx-auto h-full w-full max-w-[720px] select-text"
      style={{ touchAction: 'pan-y pinch-zoom' }}
      role="region"
      aria-roledescription="feed"
      aria-label={t('readingCard')}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onContextMenu={handleContextMenu}
    >
      <FeedCardPane
        key={current.id}
        card={current}
        enter={enterFrom}
        dragX={dragX}
        dragging={dragging}
        nav={nav}
        onRequestNext={goNext}
      />
    </div>
  );
}
