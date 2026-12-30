import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Eye, EyeOff, ImagePlus, RefreshCw, Trash2 } from 'lucide-react';
import { tr } from '../i18n';
import type { Bounds } from '../symmetry/groups';

type Picture = { url: string; name: string; width: number; height: number };
const placement = { scale: 100, x: 0, y: 0 };
function useOverlayState() {
  const [picture, setPicture] = useState<Picture>();
  const [settings, setSettings] = useState({
    ...placement,
    opacity: 60,
    visible: true,
    anchor: null as Bounds | null,
  });
  const [error, setError] = useState(false);
  const view = useRef<Bounds | null>(null);
  const request = useRef(0);
  useEffect(
    () => () => {
      request.current++;
    },
    [],
  );
  useEffect(
    () => () => {
      if (picture) URL.revokeObjectURL(picture.url);
    },
    [picture],
  );
  function update(patch: Partial<typeof settings>) {
    setSettings((previous) => ({ ...previous, ...patch }));
  }
  async function select(file?: File) {
    const id = ++request.current;
    setError(false);
    if (!file) {
      setPicture(undefined);
      return;
    }
    const url = URL.createObjectURL(file);
    try {
      if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) throw Error();
      const image = new Image();
      image.src = url;
      await image.decode();
      if (id === request.current) {
        setPicture({
          url,
          name: file.name,
          width: image.naturalWidth,
          height: image.naturalHeight,
        });
        update({ visible: true, ...(!picture ? { ...placement, opacity: 60, anchor: null } : {}) });
        return;
      }
    } catch {
      if (id === request.current) setError(true);
    }
    URL.revokeObjectURL(url);
  }
  return { picture, settings, view, error, select, update };
}
const OverlayContext = createContext<ReturnType<typeof useOverlayState> | null>(null);

// One temporary guide shared by both panes. Never enter the project, history or export scene.
export function ImageOverlayProvider({ children }: { children: ReactNode }) {
  const state = useOverlayState();
  return <OverlayContext.Provider value={state}>{children}</OverlayContext.Provider>;
}
export function ImageOverlay({ viewport, preview }: { viewport: Bounds; preview: boolean }) {
  const state = useContext(OverlayContext)!;
  useLayoutEffect(() => {
    if (!preview) state.view.current = viewport;
  }, [state.view, viewport, preview]);
  const { picture, settings } = state;
  if (!picture || !settings.visible || settings.opacity === 0) return null;
  const frame = settings.anchor ?? viewport;
  const ratio =
    (Math.min(frame.width / picture.width, frame.height / picture.height) * settings.scale) / 100;
  const width = picture.width * ratio,
    height = picture.height * ratio;
  return (
    <image
      className="image-overlay"
      pointerEvents="none"
      aria-hidden="true"
      href={picture.url}
      opacity={settings.opacity / 100}
      width={width}
      height={height}
      x={frame.x + (frame.width - width) / 2 + (settings.x * frame.width) / 100}
      y={frame.y + (frame.height - height) / 2 + (settings.y * frame.height) / 100}
    />
  );
}

export function OverlayControl({ compact = false }: { compact?: boolean }) {
  const { picture, settings, update } = useContext(OverlayContext)!;
  if (!picture) return null;
  const title = tr(settings.visible ? 'Ocultar imagen superpuesta' : 'Mostrar imagen superpuesta');
  return (
    <button
      aria-label={title}
      title={title}
      className={compact && settings.visible ? 'active' : ''}
      onClick={() => update({ visible: !settings.visible })}
    >
      {settings.visible ? <Eye size={16} /> : <EyeOff size={16} />}
    </button>
  );
}

export function ImageOverlayPanel() {
  const { picture, settings, error, view, select, update } = useContext(OverlayContext)!;
  const input = useRef<HTMLInputElement>(null);
  const pick = () => input.current?.click();
  const slider = (
    key: 'opacity' | 'scale' | 'x' | 'y',
    title: string,
    min: number,
    max: number,
  ) => (
    <label>
      <span>{title}</span>
      <input
        type="range"
        aria-label={title}
        aria-valuetext={settings[key] + '%'}
        min={min}
        max={max}
        value={settings[key]}
        onChange={(e) => update({ [key]: e.target.valueAsNumber })}
      />
      <span>{settings[key]}%</span>
    </label>
  );
  return (
    <section
      className="overlay-panel"
      aria-label={tr('Imagen superpuesta')}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <input
        ref={input}
        hidden
        type="file"
        accept="image/png,image/webp,image/jpeg"
        aria-label={tr('Archivo de imagen superpuesta')}
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (file) void select(file);
        }}
      />
      {!picture ? (
        <button className="overlay-add" onClick={pick}>
          <ImagePlus size={16} />
          {tr('Superponer imagen')}
        </button>
      ) : (
        <>
          <div className="overlay-row">
            <img src={picture.url} alt="" />
            <div>
              <strong>{tr('Imagen superpuesta')}</strong>
              <span title={picture.name}>{picture.name}</span>
            </div>
            <OverlayControl />
            <button
              title={tr('Reemplazar imagen')}
              aria-label={tr('Reemplazar imagen')}
              onClick={pick}
            >
              <RefreshCw size={15} />
            </button>
            <button
              title={tr('Quitar imagen')}
              aria-label={tr('Quitar imagen')}
              onClick={() => void select()}
            >
              <Trash2 size={15} />
            </button>
          </div>
          {slider('opacity', tr('Opacidad de la imagen'), 0, 100)}
          <label className="overlay-anchor">
            <input
              type="checkbox"
              checked={!!settings.anchor}
              onChange={(e) => update({ anchor: e.target.checked ? view.current : null })}
            />
            {tr('Anclar al dibujo')}
          </label>
          <details>
            <summary>{tr('Tamaño y posición')}</summary>
            {slider('scale', tr('Escala'), 10, 300)}
            {slider('x', tr('Horizontal'), -100, 100)}
            {slider('y', tr('Vertical'), -100, 100)}
            <button
              onClick={() =>
                update({ ...placement, anchor: settings.anchor ? view.current : null })
              }
            >
              {tr('Centrar y ajustar')}
            </button>
          </details>
          <p className="help-text">{tr('Solo en esta pestaña. No se guarda ni se exporta.')}</p>
        </>
      )}
      {error && (
        <p role="alert">{tr('No se pudo abrir la imagen. Elegí un PNG, WebP o JPEG válido.')}</p>
      )}
    </section>
  );
}
