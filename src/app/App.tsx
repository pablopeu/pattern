import { ImageOverlayProvider } from '../ui/ImageOverlay';
import { useProjectFiles } from './useProjectFiles';
import { ProjectFileInputs, ProjectSaveDialogs, ProjectImportDialogs } from './ProjectFileDialogs';
import {
  fetchShare,
  suggestionEnabled,
  setSuggestionEnabled,
  sharedIdFromLocation,
} from '../share/api';
import { defaultVisualization } from '../visualization/model';
import { finiteGenerator } from '../aperiodic/model';
import { newIsohedralTiling } from '../tiling/tiles';
import { isohedralPreset } from '../isohedral/catalog';
import { deferDialog } from '../ui/DeferredDialog';
import { Modal } from '../ui/Modal';
import { SiteFooter } from '../ui/SiteFooter';
import { CommandPalette, type Command } from '../ui/CommandPalette';
import { symmetryCatalog } from '../symmetry/config';
import { StylePanel, StyleIndicator } from '../ui/StylePanel';
import logo from '../assets/icono.png';
import { commonRectangularCell, resolvePattern } from '../symmetry/config';
import { useState, useRef, useEffect } from 'react';
import { railCategories, type Category } from '../ui/navigation';
import { Activity, BookOpen, Bookmark, Check, ChevronDown, Circle, Columns2, Copy, Download, ExternalLink, FolderOpen, HelpCircle, Hexagon, LayoutGrid, Minus, MousePointer2, Move, PaintBucket, Palette, PanelLeftClose, PanelLeftOpen, PanelRightClose, PanelRightOpen, PenLine, PenTool, Pencil, Plus, Redo2, Save, Search, Settings2, Shapes, Share2, Square, SwatchBook, Trash2, Undo2, Upload, Waypoints, X } from 'lucide-react';
import { useStudio, type Tool, type StylePage } from './useStudio';
import { newStudy, geometry, uid } from './model';
import { IDENTITY } from '../geometry/matrix';
import { serialize } from '../persistence/schema';
import { download } from '../persistence/storage';
import { Canvas } from '../editor/Canvas';
import { Panels } from '../ui/Panels';
import { buildScene } from '../patterns/engine';
import { tr, message, useI18n, useExperienceActions, type LanguagePreference, type MessageKey, type ThemePreference, type UiMode , translateMessage } from '../i18n';
import { isToolVisible } from './ui-mode';
const DiskDialog = deferDialog(async () => ({ default: (await import('../ui/DiskDialog')).DiskDialog }));
const SphereDialog = deferDialog(async () => ({ default: (await import('../ui/SphereDialog')).SphereDialog }));
const AnimationDialog = deferDialog(async () => ({ default: (await import('../ui/AnimationDialog')).AnimationDialog }));
const ShareDialog = deferDialog(async () => ({ default: (await import('../ui/ShareDialog')).ShareDialog }));
const ExampleGallery = deferDialog(async () => (await import('../ui/ExampleGallery')).loadGallery());
const ReferencesDialog = deferDialog(async () => ({ default: (await import('../ui/ReferencesDialog')).ReferencesDialog }));
const IsohedralGallery = deferDialog(async () => ({ default: (await import('../ui/IsohedralGallery')).IsohedralGallery }));
const ExportDialog = deferDialog(async () => ({ default: (await import('../ui/ExportDialog')).ExportDialog }));
const stylePages: { id: StylePage; key: MessageKey; icon: typeof Palette }[] = [
  { id: 'stroke', key: 'style.stroke', icon: PenLine },
  { id: 'profile', key: 'style.profile', icon: Activity },
  { id: 'fill', key: 'style.fill', icon: PaintBucket },
  { id: 'palette', key: 'style.palette', icon: SwatchBook },
  { id: 'presets', key: 'style.presets', icon: Bookmark },
  { id: 'object', key: 'style.object', icon: Shapes },
  { id: 'options', key: 'style.options', icon: Settings2 },
];
const tools: { id: Tool; key: MessageKey; shortcut?: string; icon: typeof MousePointer2 }[] = [
  { id: 'select', key: 'tool.select', shortcut: 'V', icon: MousePointer2 },
  { id: 'nodes', key: 'tool.nodes', shortcut: 'A', icon: Waypoints },
  { id: 'pen', key: 'tool.pen', shortcut: 'P', icon: PenTool },
  { id: 'pencil', key: 'tool.pencil', shortcut: 'B', icon: Pencil },
  { id: 'line', key: 'tool.line', shortcut: 'L', icon: Minus },
  { id: 'rectangle', key: 'tool.rectangle', shortcut: 'R', icon: Square },
  { id: 'ellipse', key: 'tool.ellipse', shortcut: 'E', icon: Circle },
  { id: 'polygon', key: 'tool.polygon', icon: Hexagon },
  { id: 'fill', key: 'tool.fill', shortcut: 'F', icon: PaintBucket },
  { id: 'pan', key: 'tool.pan', shortcut: 'H', icon: Move },
];
export default function App() {
  const s = useStudio(),
    experience = useI18n(),
    actions = useExperienceActions(),
    [allTools, setAllTools] = useState(false),
    [exportOpen, setExportOpen] = useState(false),
    [examplesOpen, setExamplesOpen] = useState(false),
    [commandOpen, setCommandOpen] = useState(false),
    [collapsed, setCollapsed] = useState(() => innerWidth <= 900),
    [category, setCategory] = useState<Category>('symmetry'),
    [help, setHelp] = useState(false),
    [referencesOpen, setReferencesOpen] = useState(false),
    [animationOpen, setAnimationOpen] = useState(false),
    [shareOpen, setShareOpen] = useState(false),
    [sharedLink, setSharedLink] = useState(''),
    [shareSuggestion, setShareSuggestion] = useState(false),
    [neverSuggest, setNeverSuggest] = useState(false),
    [isohedralOpen, setIsohedralOpen] = useState(false);
  const files = useProjectFiles(s, () => { if (suggestionEnabled()) setShareSuggestion(true); });
  const { saveOpen, setSaveOpen, save, replaceProject, importText, library, openRef, svgRef, presetRef } = files;
  const openVisualization = () => {
    s.setStyleOpen(false);
    s.change((p) => {
      p.visualization = p.visualization
        ? { ...p.visualization, active: true }
        : defaultVisualization(p, s.pattern.id);
    });
  };
  const closeVisualization = () =>
    s.change((p) => {
      if (p.visualization) p.visualization.active = false;
    });
  const openExport = () => {
    s.setStyleOpen(false);
    setExportOpen(true);
  };
  const deferredCategory = useRef<Category | null>(null);
  useEffect(() => {
    deferredCategory.current = null;
  }, [s.project.metadata.id]);
  useEffect(() => {
    if (s.tool === 'nodes') {
      s.setStylePage('object');
      s.setObjectTab('nodes');
      s.setStyleOpen(!s.inlineNodes.current);
    }
  }, [s.tool]);
  useEffect(() => {
    if (s.mode === 'apply') {
      setCategory('application');
      setCollapsed(false);
      if (innerWidth <= 900) s.setStyleOpen(false);
    }
  }, [s.mode]);
  useEffect(() => {
    const requested = s.styleRequest.current;
    s.styleRequest.current = null;
    if (
      s.selected.length &&
      (s.tool === 'select' || (s.tool === 'nodes' && !s.inlineNodes.current))
    ) {
      s.setStylePage(requested ?? 'object');
      s.setStyleTarget('selection');
      s.setStyleOpen(true);
    }
  }, [s.selected.join(','), s.tool]);
  useEffect(() => {
    const fitPanels = () => {
      if (s.styleOpen && innerWidth <= 900) setCollapsed(true);
    };
    fitPanels();
    window.addEventListener('resize', fitPanels);
    return () => window.removeEventListener('resize', fitPanels);
  }, [s.styleOpen]);
  useEffect(() => {
    const dismiss = (e: PointerEvent) => {
      const menu = document.querySelector<HTMLDetailsElement>('.main-menu[open]');
      if (menu && !menu.contains(e.target as Node)) menu.open = false;
    };
    const escape = (e: KeyboardEvent) => {
      const menu = document.querySelector<HTMLDetailsElement>('.main-menu[open]');
      if (menu && e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        menu.open = false;
        menu.querySelector('summary')?.focus();
      }
    };
    document.addEventListener('pointerdown', dismiss, true);
    document.addEventListener('keydown', escape, true);
    return () => {
      document.removeEventListener('pointerdown', dismiss, true);
      document.removeEventListener('keydown', escape, true);
    };
  }, []);
  useEffect(() => {
    if (
      s.project.visualization?.active ||
      examplesOpen ||
      saveOpen ||
      exportOpen ||
      commandOpen ||
      help ||
      referencesOpen ||
      isohedralOpen ||
      importText !== null ||
      library ||
      s.pendingAction
    ) {
      const menu = document.querySelector<HTMLDetailsElement>('.main-menu');
      if (menu) menu.open = false;
    }
  }, [
    s.project.visualization?.active,
    examplesOpen,
    saveOpen,
    exportOpen,
    commandOpen,
    help,
    referencesOpen,
    isohedralOpen,
    importText,
    library,
    s.pendingAction,
  ]);
  const openCategory = (next: Category) => {
    if (s.interactionActive.current) {
      deferredCategory.current = next;
      return;
    }
    setCategory(next);
    setCollapsed(false);
    if (innerWidth <= 900) s.setStyleOpen(false);
  };
  useEffect(() => {
    if (s.interactionActive.current || !deferredCategory.current) return;
    const next = deferredCategory.current;
    deferredCategory.current = null;
    setCategory(next);
    setCollapsed(false);
    if (innerWidth <= 900) s.setStyleOpen(false);
  }, [s.interactionVersion]);
  const activateTool = (tool: Tool) => {
    if (tool === 'region') openCategory('application');
    else setCollapsed(true);
    s.setTool(tool);
    if (tool === 'fill' && innerWidth <= 900) setCollapsed(true);
  };
  const createRegular = () => {
    setCollapsed(true);
    const g = geometry('polygon', [], true);
    Object.assign(g, s.drawStyle);
    g.parameters = { x: 0, y: 0, width: 30, height: 30, radius: 0, sides: 6 };
    if (s.mode === 'apply' && !s.region) {
      const id = uid();
      s.change((p) =>
        p.regions.push({ id, name: `Perímetro ${p.regions.length + 1}`, geometry: [g] }),
      );
      s.setRegionId(id);
    } else s.editObjects((gs) => gs.push(g));
    s.setInstance(IDENTITY);
    s.setSelected([g.id]);
    s.setObjectTab('shape');
    s.setStylePage('object');
    s.setStyleTarget('selection');
    s.setStyleOpen(true);
  };
  // Apertura de un enlace público (PRD v3.1 §11): copia temporal, nunca sobrescribe en silencio.
  useEffect(() => {
    const id = sharedIdFromLocation();
    if (!id) return;
    let cancelled = false;
    void fetchShare(id)
      .then((shared) => {
        if (cancelled) return;
        const copy = structuredClone(shared);
        copy.metadata.id = uid();
        copy.metadata.createdAt = copy.metadata.updatedAt = new Date().toISOString();
        replaceProject(copy, 'abrir una creación compartida', () => {
          setSharedLink(new URL(`s/${id}`, document.baseURI).href);
        });
      })
      .catch((error) => s.setMessage((error as Error).message));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const openExamples = () => {
    s.setStyleOpen(false);
    setExamplesOpen(true);
  };
  const openIsohedral = () => {
    s.setStyleOpen(false);
    setIsohedralOpen(true);
  };
  const commands: Command[] = [
    {
      id: 'isohedral-catalog',
      label: tr('Explorar catálogo isoédrico IH1–IH93'),
      keywords: 'teselas figurativas encastre bordes',
      run: () => {
        openCategory('tiles');
        openIsohedral();
      },
    },
    {
      id: 'references',
      label: tr('Repositorios y referencias'),
      keywords: 'código fuentes proyectos consultados',
      run: () => setReferencesOpen(true),
    },
    {
      id: 'visualization',
      label: tr('Visualizar patrón · disco o esfera'),
      keywords: 'poincaré hiperbólica esfera derivada disco artístico',
      run: openVisualization,
    },
    {
      id: 'animation',
      label: tr('Animar · GIF y WebM'),
      keywords: 'animación loop línea temporal video gif giro',
      run: () => setAnimationOpen(true),
    },
    {
      id: 'composition-recursive',
      label: tr('Explorar composición recursiva'),
      keywords: 'square limit cuadrantes autosimilar peces',
      run: () => {
        openCategory('symmetry');
        s.openComposition();
      },
    },
    {
      id: 'composition-spiral',
      label: tr('Explorar espirales y semejanzas'),
      keywords: 'espiral roseta escala giro',
      run: () => {
        openCategory('symmetry');
        s.openComposition();
      },
    },
    {
      id: 'examples-gallery',
      label: tr('Galería de ejemplos'),
      keywords: 'peces aves ejemplos escher originales',
      run: openExamples,
    },
    ...tools.map((t) => ({
      id: `tool-${t.id}`,
      label: message(t.key),
      keywords: `${t.id} ${t.shortcut ?? ''} ${message(t.key)}`,
      run: () => {
        activateTool(t.id);
      },
    })),
    ...railCategories.map((c) => ({
      id: `category-${c.id}`,
      label: message('rail.open', { name: message(`category.${c.id}` as MessageKey) }),
      keywords: `${c.id} ${message(`category.${c.id}` as MessageKey)}`,
      run: () => openCategory(c.id),
    })),
    ...symmetryCatalog.map((choice) => ({
      id: `symmetry-${choice.family}-${choice.group}`,
      label: `Simetría ${choice.group === 'none' ? 'Libre' : choice.group}`,
      keywords: choice.family,
      run: () => {
        openCategory('symmetry');
        s.changeSymmetryChoice(choice);
      },
    })),
    {
      id: 'regular',
      label: tr('Polígono paramétrico'),
      keywords: 'forma regular lados',
      run: createRegular,
    },
    {
      id: 'catalog',
      label: tr('Explorar catálogo de simetrías'),
      run: () => {
        openCategory('symmetry');
        s.setCatalogOpen(true);
      },
    },
    {
      id: 'width',
      label: tr('Cambiar grosor de trazo'),
      run: () => {
        s.setStylePage('stroke');
        s.setStyleOpen(true);
        requestAnimationFrame(() =>
          document.querySelector<HTMLInputElement>('input[aria-label="Grosor de trazo"]')?.focus(),
        );
      },
    },
    { id: 'export-svg', label: tr('Exportar SVG'), run: openExport },
    {
      id: 'save',
      label: tr('Guardar proyecto JSON'),
      run: () => {
        void save();
      },
    },
    { id: 'import', label: tr('Importar SVG'), run: () => svgRef.current?.click() },
  ];
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (!document.querySelector('dialog[open],.modal-shade')) setCommandOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  let status = 'UNVERIFIED',
    statusText = '';
  try {
    const scene = buildScene(s.effectivePattern, { x: 0, y: 0, width: 1, height: 1 });
    status = scene.status;
    statusText = scene.message;
  } catch (e) {
    statusText = (e as Error).message;
  }
  const confirmedVisible = s.project.patterns
    .filter((p) => p.visible)
    .map((p) => resolvePattern(p, s.project));
  const mixed = confirmedVisible.length > 1,
    commonCell = mixed ? commonRectangularCell(confirmedVisible) : null;
  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="./" aria-label={tr('Pattern Studio')}>
          <img src={logo} alt="PEU Patterns" width="142" height="66" />
        </a>
        <div className="app-title">
          <strong>{tr('Patterns')}</strong>
          <small>{message('app.tagline')}</small>
        </div>
        <div className="mode-switch" role="tablist" aria-label={message('work.context')}>
          {(['edit', 'pattern', 'apply'] as const).map((mode) => (
            <button
              key={mode}
              role="tab"
              aria-selected={s.mode === mode}
              title={message(`mode.${mode}.title` as MessageKey)}
              className={s.mode === mode ? 'active' : ''}
              onClick={() => {
                s.setMode(mode);
                if (mode === 'apply') {
                  setCategory('application');
                  setCollapsed(false);
                  if (innerWidth <= 900) s.setStyleOpen(false);
                }
                if ((mode === 'apply') !== (s.mode === 'apply')) {
                  s.setSelected([]);
                  s.setTool('select');
                }
                s.setSymmetryPreview(null);
              }}
            >
              {message(`mode.${mode}` as MessageKey)}
            </button>
          ))}
        </div>
        <div className="top-actions">
          <details className="experience-menu">
            <summary title={message('experience.quick')} aria-label={message('experience.quick')}>
              <Settings2 size={17} />
              <span>{message('experience.quick')}</span>
            </summary>
            <div className="menu-popover experience-popover">
              <label>
                {message('prefs.language')}
                <select
                  aria-label={message('prefs.language')}
                  value={experience.language}
                  onChange={(e) => actions.setLanguage(e.target.value as LanguagePreference)}
                >
                  <option value="auto">{message('prefs.language.auto')}</option>
                  <option value="es">{message('prefs.language.es')}</option>
                  <option value="en">{message('prefs.language.en')}</option>
                </select>
              </label>
              <label>
                {message('prefs.appearance')}
                <select
                  aria-label={message('prefs.appearance')}
                  value={experience.theme}
                  onChange={(e) => actions.setTheme(e.target.value as ThemePreference)}
                >
                  <option value="auto">{message('prefs.appearance.auto')}</option>
                  <option value="light">{message('prefs.appearance.light')}</option>
                  <option value="dark">{message('prefs.appearance.dark')}</option>
                </select>
              </label>
              <label>
                {message('prefs.uiMode')}
                <select
                  aria-label={message('prefs.uiMode')}
                  value={experience.uiMode}
                  onChange={(e) => actions.setUiMode(e.target.value as UiMode)}
                >
                  <option value="simple">{message('prefs.uiMode.simple')}</option>
                  <option value="advanced">{message('prefs.uiMode.advanced')}</option>
                </select>
              </label>
            </div>
          </details>
          <button
            className="command-trigger icon-button"
            title={message('header.search.title')}
            aria-label={message('header.search')}
            onClick={() => setCommandOpen(true)}
          >
            <Search size={18} />
          </button>
          <span className={`save-indicator ${s.saved.includes('Error') ? 'error' : ''}`}>
            <Check size={13} />
            {translateMessage(s.saved)}
          </span>
          <button
            className="icon-button"
            title={message('header.save.title')}
            aria-label={message('header.save')}
            onClick={save}
          >
            <Save size={18} />
          </button>
          <details
            className="main-menu"
            onClick={(e) => {
              if ((e.target as HTMLElement).closest('.menu-popover button,.menu-popover a'))
                e.currentTarget.removeAttribute('open');
            }}
          >
            <summary
              title={message('header.file.title')}
              onClick={() => s.setStyleOpen(false)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') event.stopPropagation();
              }}
            >
              {message('header.file')} <ChevronDown size={13} />
            </summary>
            <div className="menu-popover">
              <label className="file-project-name">
                {message('header.projectName')}
                <input
                  aria-label={message('header.projectName')}
                  value={s.project.metadata.name}
                  onChange={(e) =>
                    s.change((p) => {
                      p.metadata.name = e.target.value;
                    })
                  }
                />
              </label>
              <button
                onClick={() => {
                  replaceProject(
                    newStudy(),
                    'crear un proyecto nuevo',
                    () => {
                      s.setMode('edit');
                      setCategory('symmetry');
                      setCollapsed(innerWidth <= 900);
                    },
                    { fresh: true },
                  );
                }}
              >
                <Plus size={15} /> {message('menu.new')}
              </button>
              <button onClick={() => openRef.current?.click()}>
                <FolderOpen size={15} /> {message('menu.open')}
              </button>
              <button onClick={save}>
                <Save size={15} /> {message('menu.save')}
              </button>
              <button
                onClick={() => {
                  const p = structuredClone(s.project);
                  p.metadata.id = uid();
                  p.metadata.name += ' copia';
                  replaceProject(p, 'duplicar el proyecto');
                }}
              >
                <Copy size={15} /> {message('menu.duplicate')}
              </button>
              <button
                onClick={() => void files.showLibrary()}
              >
                <FolderOpen size={15} /> {message('menu.library')}
              </button>
              <hr />
              <button onClick={openExamples}>
                <LayoutGrid size={15} /> {message('menu.examples')}
              </button>
              <hr />
              <button
                onClick={() => files.savePreset(s.pattern, s.project.mainSymmetry)}
              >
                {message('menu.exportPreset')}
              </button>
              <button onClick={() => presetRef.current?.click()}>{message('menu.importPreset')}</button>
              <button onClick={() => setHelp(true)}>
                <HelpCircle size={15} /> {message('menu.help')}
              </button>
              {import.meta.env.DEV && (
                <a href={`http://${location.hostname}:4174`} target="_blank" rel="noreferrer">
                  <ExternalLink size={15} /> {message('menu.dev')}
                </a>
              )}
            </div>
          </details>
          <button
            className="share-trigger"
            aria-label={message('header.share')}
            title={message('header.share.title')}
            onClick={() => setShareOpen(true)}
          >
            <Share2 size={16} /> <span className="share-label">{message('header.share')}</span>
          </button>
          <button className="primary-button export-trigger" onClick={openExport}>
            <Download size={16} /> {message('header.export')}
          </button>
        </div>
      </header>
      <ImageOverlayProvider>
      <main className={`workspace ${collapsed ? 'panel-collapsed' : ''}`}>
        <nav className="tool-rail" aria-label={tr('Herramientas y categorías')}>
          <div className="category-rail" role="group" aria-label={message('rail.categories')}>
            {railCategories.map(({ id }) => (
              <button
                key={id}
                title={message(`category.${id}` as MessageKey)}
                aria-label={message('rail.open', { name: message(`category.${id}` as MessageKey) })}
                aria-pressed={!collapsed && category === id}
                className={!collapsed && category === id ? 'active' : ''}
                onClick={() => openCategory(id)}
              >
                {message(`category.${id}` as MessageKey)}
              </button>
            ))}
          </div>
          <div className="rail-tools" role="group" aria-label={message('rail.tools')}>
            {tools
              .filter(
                (t) =>
                  t.id !== 'pan' &&
                  (allTools || s.tool === t.id || isToolVisible(t.id, experience.uiMode)),
              )
              .map(({ id, key, shortcut, icon: Icon }, i) => {
                const label = message(key);
                return (
                  <button
                    key={id}
                    className={`${s.tool === id ? 'active' : ''} ${i === 2 || i === 8 ? 'tool-gap' : ''}`}
                    title={`${label}${shortcut ? ' (' + shortcut + ')' : ''}`}
                    aria-label={label}
                    aria-pressed={s.tool === id}
                    onClick={() => {
                      activateTool(id);
                    }}
                  >
                    <Icon size={20} strokeWidth={1.6} />
                  </button>
                );
              })}
            {experience.uiMode === 'simple' && !allTools && (
              <button
                title={message('tool.more.title')}
                aria-label={message('tool.more')}
                onClick={() => setAllTools(true)}
              >
                <Plus size={18} />
              </button>
            )}
            <div className="rail-divider" />
            <button
              title={message('tool.regular.title')}
              aria-label={message('tool.regular')}
              onClick={() => {
                createRegular();
              }}
            >
              <Hexagon size={19} />
              <small>+</small>
            </button>
            <button
              title={tr('Importar SVG')}
              aria-label={tr('Importar SVG')}
              onClick={() => svgRef.current?.click()}
            >
              <Upload size={19} />
            </button>
            <button
              title={tr('Eliminar selección')}
              aria-label={tr('Eliminar selección')}
              disabled={!s.selected.length}
              onClick={s.deleteSelected}
            >
              <Trash2 size={18} />
            </button>
          </div>
          <div className="rail-bottom">
            <button
              title={tr('Panel de propiedades')}
              aria-label={tr('Plegar panel')}
              onClick={() => setCollapsed((v) => !v)}
            >
              {collapsed ? <PanelLeftOpen size={19} /> : <PanelLeftClose size={19} />}
            </button>
            <button title={tr('Ayuda y atajos')} aria-label={tr('Ayuda')} onClick={() => setHelp(true)}>
              <HelpCircle size={19} />
            </button>
            <button
              title={tr('Repositorios y referencias')}
              aria-label={tr('Referencias')}
              onClick={() => setReferencesOpen(true)}
            >
              <BookOpen size={19} />
            </button>
          </div>
        </nav>
        <Panels
          studio={s}
          category={category}
          collapsed={collapsed}
          onCollapse={() => setCollapsed(true)}
          onExamples={openExamples}
          onIsohedral={openIsohedral}
          onImport={() => svgRef.current?.click()}
        />
        <section className="drawing-area">
          {s.mode !== 'apply' && (
            <div className="continuous-view-controls">
              <button
                disabled={
                  !s.visiblePatterns.some(
                    (p) =>
                      !finiteGenerator(p.generator) &&
                      !p.composition?.enabled &&
                      (p.tiling || ['wallpaper', 'frieze'].includes(p.symmetry.family)),
                  )
                }
                aria-pressed={s.project.preferences.repetitionView === 'single'}
                onClick={() =>
                  s.change((p) => {
                    p.preferences.repetitionView =
                      !p.preferences.split && p.preferences.repetitionView === 'single'
                        ? 'extended'
                        : 'single';
                    p.preferences.sourceView = false;
                    p.preferences.split = false;
                  })
                }
              >
                {tr('Una celda')}
              </button>
              <span>
                {s.symmetryPreview
                  ? 'Previsualización temporal'
                  : s.pattern.composition?.enabled
                    ? s.project.preferences.sourceView
                      ? 'Motivo fuente · composición enlazada'
                      : tr('Composición finita')
                    : tr('Simetría confirmada')}{' '}
                · {(() => {
                  const found = tools.find((t) => t.id === s.tool);
                  return found ? message(found.key) : s.tool;
                })()}
              </span>
            </div>
          )}
          <div className="workspace-bar">
            <div className="breadcrumb">
              <span>
                {s.mode === 'apply'
                  ? 'APLICACIÓN'
                  : s.pattern.generator.kind === 'motif'
                    ? 'MOTIVO PROPIO'
                    : 'GENERADOR'}
              </span>
              <i>/</i>
              <strong>{s.pattern.name}</strong>
            </div>
            <div className="workspace-actions">
              <button
                aria-label={tr('Visualizar patrón')}
                title={tr('Visualización geométrica o artística del patrón')}
                onClick={openVisualization}
              >
                <Circle size={17} />
                <span>{tr('Visualizar')}</span>
              </button>
              <button
                aria-label={tr('Animar')}
                title={tr('Animación determinística y exportación GIF/WebM')}
                onClick={() => setAnimationOpen(true)}
              >
                <Circle size={17} />
                <span>{tr('Animar')}</span>
              </button>
              <StyleIndicator studio={s} />
              <button
                title={tr('Deshacer (Ctrl+Z)')}
                aria-label={tr('Deshacer')}
                disabled={!s.canUndo}
                onClick={s.undo}
              >
                <Undo2 size={17} />
              </button>
              <button
                title={tr('Rehacer (Ctrl+Shift+Z)')}
                aria-label={tr('Rehacer')}
                disabled={!s.canRedo}
                onClick={s.redo}
              >
                <Redo2 size={17} />
              </button>
              <i />
              {s.mode === 'edit' && (
                <button
                  className={s.project.preferences.split ? 'active' : ''}
                  title={tr('Vista dividida sincronizada')}
                  aria-label={tr('Vista dividida')}
                  onClick={() =>
                    s.change((p) => {
                      p.preferences.split = !p.preferences.split;
                    })
                  }
                >
                  {s.project.preferences.split ? <Columns2 size={18} /> : <LayoutGrid size={18} />}
                  <span>{s.project.preferences.split ? tr('Dividida') : tr('Una vista')}</span>
                </button>
              )}
              <button
                title={tr('Snap · Distancia de atracción en Preferencias')}
                className={(s.project.preferences.snapNodes ?? true) ? 'active' : ''}
                aria-label={tr('Snapping')}
                onClick={() =>
                  s.change((p) => {
                    p.preferences.snapNodes = !(p.preferences.snapNodes ?? true);
                  })
                }
              >
                <Settings2 size={16} />
                <span>{tr('Snap')}</span>
              </button>
            </div>
          </div>
          <div
            className={`canvases ${s.mode === 'edit' && s.project.preferences.split ? 'split' : ''}`}
          >
            {s.mode === 'edit' && s.project.preferences.split ? (
              <>
                <Canvas studio={s} cellOnly />
                <Canvas studio={s} previewOnly />
              </>
            ) : (
              <Canvas studio={s} editorOnly={s.project.preferences.sourceView} onExamples={openExamples} />
            )}
          </div>
          <footer className="statusbar">
            <div
              className={`periodicity-status ${status === 'PERIODIC_SEAMLESS' ? 'periodic' : 'finite'}`}
              title={translateMessage(statusText)}
            >
              <span />
              {mixed
                ? commonCell
                  ? 'Composición · celda común verificada'
                  : 'Composición · sin celda común verificada'
                : s.effectivePattern.tiling && !finiteGenerator(s.effectivePattern.generator)
                  ? tr('Teselas · cobertura periódica')
                  : status === 'FREE_NONPERIODIC'
                    ? tr('Libre · sin repetición')
                    : status === 'PERIODIC_SEAMLESS'
                      ? s.effectivePattern.symmetry.family === 'frieze'
                        ? tr('Friso · periódico en una dirección')
                        : tr('Periódico · seamless')
                      : status === 'FINITE_NONPERIODIC'
                        ? s.effectivePattern.generator.kind === 'girih'
                          ? tr('Girih · parche finito')
                          : finiteGenerator(s.effectivePattern.generator)
                            ? tr('Parche aperiódico finito')
                            : tr('Composición finita · no periódica')
                        : tr('Sin verificar')}
              <small>
                {finiteGenerator(s.effectivePattern.generator)
                  ? s.effectivePattern.generator.kind
                  : s.effectivePattern.tiling
                    ? `Motivo local: ${s.effectivePattern.symmetry.family === 'none' ? 'Libre' : s.effectivePattern.symmetry.group}`
                    : s.effectivePattern.symmetry.family === 'none'
                      ? 'Libre'
                      : s.effectivePattern.symmetry.group}
              </small>
            </div>
            <div>
              {tr('{n} objetos fuente', { n: s.objects.length })} <i />{' '}
              {s.selected.length
                ? tr('{n} seleccionados', { n: s.selected.length })
                : tr('Geometría no destructiva')}{' '}
              <i /> {s.project.documentUnits}
            </div>
          </footer>
        </section>
        <div className="style-dock">
          <StylePanel studio={s} />
          <nav className="style-panel-rail" aria-label={tr('Accesos del panel derecho')}>
            {stylePages.map(({ id, key, icon: Icon }) => {
              const label = message(key);
              return (
              <button
                key={id}
                title={
                  id === 'object' && !s.styleSelection.length
                    ? `${message('style.object')} · ${message('common.select')}`
                    : label
                }
                aria-label={`${message('rail.stylePanel')}: ${label}`}
                aria-pressed={s.styleOpen && s.stylePage === id}
                disabled={id === 'object' && !s.styleSelection.length}
                onClick={() => {
                  s.setStylePage(id);
                  s.setStyleOpen(true);
                }}
              >
                <Icon size={18} strokeWidth={1.6} />
              </button>
              );
            })}
            <button
              className="quick-colors"
              title={tr('Colores de trazo y relleno')}
              aria-label={tr('Colores de trazo y relleno')}
              aria-pressed={s.styleOpen && s.stylePage === 'colors'}
              onClick={() => {
                s.setStylePage('colors');
                s.setStyleOpen(true);
              }}
            >
              <span
                className="quick-stroke"
                style={{
                  background:
                    s.styleContext.value.stroke === 'none'
                      ? 'linear-gradient(135deg,white 43%,#af5858 44% 56%,white 57%)'
                      : s.styleContext.value.stroke,
                }}
              />
              <span
                className="quick-fill"
                style={{
                  background:
                    s.styleContext.value.fill === 'none'
                      ? 'linear-gradient(135deg,white 43%,#af5858 44% 56%,white 57%)'
                      : s.styleContext.value.fill,
                }}
              />
            </button>
            <button
              className="style-panel-toggle"
              title={s.styleOpen ? 'Plegar panel derecho' : 'Desplegar panel derecho'}
              aria-label={s.styleOpen ? 'Plegar panel derecho' : 'Desplegar panel derecho'}
              aria-expanded={s.styleOpen}
              onClick={() => s.setStyleOpen(!s.styleOpen)}
            >
              {s.styleOpen ? <PanelRightClose size={19} /> : <PanelRightOpen size={19} />}
            </button>
          </nav>
        </div>
      </main>
      </ImageOverlayProvider>
      <SiteFooter />
      <ProjectFileInputs files={files} />
      {s.message && (
        <div className="toast" role="status">
          {translateMessage(s.message)}
          <button aria-label={tr('Cerrar mensaje')} onClick={() => s.setMessage('')}>
            <X size={16} />
          </button>
        </div>
      )}
      {commandOpen && <CommandPalette commands={commands} onClose={() => setCommandOpen(false)} />}
      {animationOpen && <AnimationDialog studio={s} onClose={() => setAnimationOpen(false)} />}
      {shareOpen && <ShareDialog studio={s} onClose={() => setShareOpen(false)} />}
      {shareSuggestion && (
        <div className="share-suggestion" role="status" aria-label={tr('Sugerencia de compartir')}>
          <p>{tr('¿Querés compartir tu creación?')}</p>
          <label>
            <input
              type="checkbox"
              aria-label={tr('No volver a preguntarme')}
              checked={neverSuggest}
              onChange={(e) => setNeverSuggest(e.target.checked)}
            />
            No volver a preguntarme
          </label>
          <span>
            <button
              onClick={() => {
                setShareSuggestion(false);
                setShareOpen(true);
                if (neverSuggest) setSuggestionEnabled(false);
              }}
            >
              Compartir
            </button>
            <button
              onClick={() => {
                setShareSuggestion(false);
                if (neverSuggest) setSuggestionEnabled(false);
              }}
            >
              Ahora no
            </button>
          </span>
        </div>
      )}
      {sharedLink && (
        <div className="shared-banner" role="status" aria-label={tr('Creación compartida abierta')}>
          <p>Creación compartida abierta como copia editable.</p>
          <span>
            <button
              onClick={() =>
                download(
                  serialize(s.projectRef.current),
                  (s.projectRef.current.metadata.name || 'creacion') + '.pattern.json',
                )
              }
            >
              Descargar JSON
            </button>
            <button onClick={() => setSharedLink('')}>{tr('Cerrar')}</button>
          </span>
        </div>
      )}
      {examplesOpen && (
        <ExampleGallery
          onClose={() => setExamplesOpen(false)}
          onSelect={(project) => {
            setExamplesOpen(false);
            replaceProject(project, 'cargar un ejemplo', () => {
              s.setMode('edit');
              s.setSelected([]);
              if (
                (project.patterns[0].tiling || finiteGenerator(project.patterns[0].generator)) &&
                !project.patterns[0].composition?.enabled
              ) {
                setCategory('tiles');
                s.setTileTab('shape');
              } else {
                setCategory('symmetry');
                s.openComposition();
              }
              setCollapsed(innerWidth <= 900);
              s.requestFit();
            });
          }}
        />
      )}
      {s.loaded && s.project.visualization?.active && (
        s.project.visualization.kind === 'sphere' ? (
          <SphereDialog
            key={s.project.metadata.id + ':sphere'}
            studio={s}
            onClose={closeVisualization}
            onSave={() => setSaveOpen(true)}
          />
        ) : (
          <DiskDialog
            key={s.project.metadata.id + ':' + s.project.visualization.kind}
            studio={s}
            onClose={closeVisualization}
            onSave={() => setSaveOpen(true)}
          />
        )
      )}
      <ProjectSaveDialogs files={files} name={s.project.metadata.name} />
      {exportOpen && <ExportDialog studio={s} onClose={() => setExportOpen(false)} />}
      <ProjectImportDialogs files={files} />
      {isohedralOpen && (
        <IsohedralGallery
          onClose={() => setIsohedralOpen(false)}
          onSelect={(type, curved) => {
            setIsohedralOpen(false);
            if (finiteGenerator(s.pattern.generator)) {
              s.setMessage(
                'Convertí el parche aperiódico a paths antes de usar teselas periódicas.',
              );
              return;
            }
            const fresh = newIsohedralTiling(type);
            fresh.edges = isohedralPreset(type, curved).edges;
            s.change((project) => {
              const p = project.patterns.find((p) => p.id === s.pattern.id)!,
                previous = p.tiling;
              p.tiling = {
                ...fresh,
                width: previous?.width ?? 60,
                origin: previous?.origin ?? { x: 0, y: 0 },
                rotation: previous?.rotation ?? 0,
                showOutline: previous?.showOutline ?? true,
              };
              if (p.composition) p.composition.enabled = false;
            });
            s.setTileEdge(0);
            s.setTileNode(1);
            s.setInstanceExplicit(false);
            openCategory('tiles');
            s.updateViewPreferences({ sourceView: false, repetitionView: 'extended' });
            s.requestFit();
          }}
        />
      )}
      {referencesOpen && <ReferencesDialog onClose={() => setReferencesOpen(false)} />}
      {help && (
        <Modal label={tr('Ayuda')} className="simple-modal" onClose={() => setHelp(false)}>
          <section className="small-dialog help-dialog">
            <header>
              <h2>{tr('Un estudio para explorar.')}</h2>
              <button aria-label={tr('Cerrar ayuda')} onClick={() => setHelp(false)}>
                <X size={19} />
              </button>
            </header>
            <p>
              {tr('Dibujá una forma, elegí una simetría y mirá cómo se transforma. Cada copia sigue vinculada a la geometría original.')}
            </p>
            <div className="shortcut-grid">
              {tools
                .filter((t) => t.shortcut)
                .map((t) => (
                  <div key={t.id}>
                    <span>{message(t.key)}</span>
                    <kbd>{t.shortcut}</kbd>
                  </div>
                ))}
              <div>
                <span>{tr('Deshacer / rehacer')}</span>
                <kbd>{tr('Ctrl Z / Shift Z')}</kbd>
              </div>
              <div>
                <span>{tr('Duplicar')}</span>
                <kbd>{tr('Ctrl D')}</kbd>
              </div>
              <div>
                <span>{tr('Seleccionar todo')}</span>
                <kbd>{tr('Ctrl A')}</kbd>
              </div>
              <div>
                <span>{tr('Pan')}</span>
                <kbd>{tr('Espacio + arrastrar')}</kbd>
              </div>
              <div>
                <span>{tr('Zoom al cursor')}</span>
                <kbd>{tr('Ctrl + rueda')}</kbd>
              </div>
              <div>
                <span>{tr('Terminar path')}</span>
                <kbd>{tr('Enter / doble clic')}</kbd>
              </div>
              <div>
                <span>{tr('Cerrar path')}</span>
                <kbd>{tr('Shift Enter / primer nodo')}</kbd>
              </div>
              <div>
                <span>{tr('Cancelar path')}</span>
                <kbd>{tr('Esc')}</kbd>
              </div>
            </div>
            <p className="help-text">
              {tr('Pluma: clic para anclar; arrastrá para crear tangentes. Nodos: mové los cuadrados y sus tiradores. Alt permite separar tangentes. Shift suma objetos a la selección; Alt selecciona un miembro del grupo.')}
            </p>
            <p className="help-text">
              {tr('En Aplicar, dibujá un perímetro y usá «Aplicar al perímetro». El guardado JSON conserva el proyecto completo; el autosave vive en este navegador.')}
            </p>
          </section>
        </Modal>
      )}
    </div>
  );
}
