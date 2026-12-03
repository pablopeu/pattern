import { flushSync } from 'react-dom';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Point } from '../geometry/matrix';
import type { Bounds } from '../symmetry/groups';

export const PIXELS_PER_MM = 7.559055118;
export const centeredView = (width: number, height: number): Bounds => ({
  x: -width / PIXELS_PER_MM / 2,
  y: -height / PIXELS_PER_MM / 2,
  width: width / PIXELS_PER_MM,
  height: height / PIXELS_PER_MM,
});
/** Local camera lifecycle. No Studio, document mutations or gesture ownership.
 * Size and viewBox are committed together before paint to preserve panel stability.
 */
export function useCanvasViewport(viewReset: number) {
  const [view, setView] = useState<Bounds>({ x: -110, y: -100, width: 300, height: 240 }),
    [size, setSize] = useState({ width: 1000, height: 800 });
  const freshView = useRef(false),
    viewSize = useRef(size),
    measuredWidth = useRef<number | undefined>(undefined),
    cellCenter = useRef<Point | null>(null);
  viewSize.current = size;
  useEffect(() => {
    if (!viewReset) return;
    freshView.current = true;
    setView(centeredView(viewSize.current.width, viewSize.current.height));
  }, [viewReset]);
  const svgRef = useRef<SVGSVGElement>(null),
    container = useRef<HTMLDivElement>(null);
  const actualView = useMemo(
    () => ({ ...view, height: (view.width * size.height) / size.width }),
    [view, size],
  );
  useEffect(() => {
    if (!container.current) return;
    const observer = new ResizeObserver((entries) => {
      const r = entries[0].contentRect;
      const width = Math.max(1, r.width);
      // ResizeObserver runs before paint. Commit the camera and its measured
      // viewport together, so SVG never paints a new box with an old viewBox.
      flushSync(() => {
        if (freshView.current) setView(centeredView(width, Math.max(1, r.height)));
        else if (measuredWidth.current !== undefined) {
          const ratio = width / measuredWidth.current;
          setView((v) => {
            const width = v.width * ratio,
              center = cellCenter.current;
            return center
              ? {
                  x: center.x - width / 2,
                  y: center.y - (width * r.height) / Math.max(1, r.width) / 2,
                  width,
                  height: (width * r.height) / Math.max(1, r.width),
                }
              : { ...v, width };
          });
        }
        measuredWidth.current = width;
        setSize({ width, height: Math.max(1, r.height) });
      });
    });
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);
  return {
    view,
    setView,
    size,
    setSize,
    freshView,
    measuredWidth,
    cellCenter,
    actualView,
    svgRef,
    container,
  };
}
