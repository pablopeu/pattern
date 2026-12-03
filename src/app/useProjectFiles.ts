import { useRef, useState } from 'react';
import type { Studio } from './useStudio';
import { uid, type Project, type Pattern, type Symmetry } from './model';
import { studyFileName } from './naming';
import { parseProject, serialize } from '../persistence/schema';
import { autosave, download, savedProjects, loadSavedProject } from '../persistence/storage';
import { parsePreset } from '../persistence/presets';
import { importSVG } from '../persistence/svg-import';
import { freezePattern } from '../symmetry/config';
import { IDENTITY } from '../geometry/matrix';

/** File workflows can edit only through canonical Studio actions. No selection
 * geometry, gesture state, history or viewport is owned by this controller.
 */
export type ProjectFilePort = Pick<
  Studio,
  | 'projectRef'
  | 'change'
  | 'load'
  | 'requestDestructive'
  | 'pendingAction'
  | 'continueDestructive'
  | 'cancelDestructive'
  | 'setFileSaved'
  | 'setMessage'
  | 'setStyleOpen'
  | 'mode'
  | 'setRegionId'
  | 'setSelected'
  | 'setInstance'
  | 'editObjects'
  | 'setPatternId'
>;

export function useProjectFiles(port: ProjectFilePort, onSaved: () => void) {
  const [saveOpen, setSaveOpen] = useState(false),
    [saving, setSaving] = useState(false),
    [importText, setImportText] = useState<string | null>(null),
    [importWidth, setImportWidth] = useState(100),
    [library, setLibrary] = useState<Awaited<ReturnType<typeof savedProjects>> | null>(null);
  const openRef = useRef<HTMLInputElement>(null),
    svgRef = useRef<HTMLInputElement>(null),
    presetRef = useRef<HTMLInputElement>(null);
  const save = () => {
    port.setStyleOpen(false);
    setSaveOpen(true);
  };
  const saveNamed = async (name: string) => {
    if (saving) return;
    const pending = port.pendingAction;
    let project = structuredClone(port.projectRef.current);
    project.metadata.name = studyFileName(name);
    setSaving(true);
    try {
      parseProject(serialize(project));
      port.change((p) => {
        p.metadata.name = project.metadata.name;
      });
      project = port.projectRef.current;
      try {
        await autosave(project);
      } catch (error) {
        if (pending)
          throw Error(
            'No se pudo guardar en este navegador. El trabajo se conserva; reintentá o cancelá. ' +
              (error as Error).message,
          );
      }
      download(serialize(project), project.metadata.name + '.pattern.json');
      port.setFileSaved(port.projectRef.current === project);
      if (pending && port.projectRef.current !== project) {
        port.setMessage(
          'El trabajo cambió durante el guardado. Guardalo nuevamente antes de continuar.',
        );
        return;
      }
      setSaveOpen(false);
      port.setMessage('Proyecto guardado como archivo JSON editable.');
      if (!pending) onSaved();
      if (pending) port.continueDestructive(pending);
    } catch (error) {
      port.setMessage('No se puede guardar: ' + (error as Error).message);
    } finally {
      setSaving(false);
    }
  };
  const replaceProject = (
    project: Project,
    label: string,
    after: () => void = () => {},
    options: { fresh?: boolean } = {},
  ) => {
    port.requestDestructive(label, () => {
      port.load(project, options);
      after();
    });
  };
  const open = async (file: File | undefined) => {
    if (!file) return;
    try {
      replaceProject(parseProject(await file.text()), 'abrir otro proyecto', () =>
        port.setMessage('Proyecto recuperado.'),
      );
    } catch (e) {
      port.setMessage((e as Error).message);
    }
  };
  const importFile = async () => {
    if (!importText) return;
    try {
      const imported = importSVG(importText, importWidth);
      if (port.mode === 'apply') {
        if (imported.geometry.some((g) => !g.closed))
          throw Error(
            'El SVG contiene paths abiertos. Cerrá esos trazados en el archivo o importalos en Diseño; no se cerrarán automáticamente.',
          );
        const id = uid();
        port.change((p) =>
          p.regions.push({
            id,
            name: `Perímetro importado ${p.regions.length + 1}`,
            geometry: imported.geometry,
          }),
        );
        port.setRegionId(id);
        port.setSelected([]);
        port.setInstance(IDENTITY);
      } else {
        port.editObjects((gs) => gs.push(...imported.geometry));
        port.setSelected(imported.geometry.map((g) => g.id));
        port.setInstance(IDENTITY);
      }
      setImportText(null);
      port.setMessage(
        imported.warnings.join(' · ') || 'SVG importado conservando sus dimensiones.',
      );
    } catch (e) {
      port.setMessage((e as Error).message);
    }
  };
  const showLibrary = async () => {
    try {
      await autosave(port.projectRef.current);
      setLibrary(await savedProjects());
    } catch (error) {
      port.setMessage((error as Error).message);
    }
  };
  const openSaved = async (id: string) => {
    try {
      const project = await loadSavedProject(id);
      setLibrary(null);
      replaceProject(project, 'abrir un proyecto de la biblioteca');
    } catch (error) {
      port.setMessage((error as Error).message);
    }
  };
  const readSVG = async (file?: File) => {
    if (file) setImportText(await file.text());
  };
  const importPreset = async (file?: File) => {
    if (!file) return;
    try {
      const pattern = parsePreset(await file.text());
      port.change((p) => p.patterns.push(pattern));
      port.setPatternId(pattern.id);
      port.setSelected([]);
      port.setMessage('Preset importado como patrón editable.');
    } catch (error) {
      port.setMessage((error as Error).message);
    }
  };
  const savePreset = (pattern: Pattern, mainSymmetry: Symmetry) =>
    download(
      JSON.stringify({ presetVersion: 6, pattern: freezePattern(pattern, mainSymmetry) }, null, 2),
      pattern.name + '.preset.json',
    );
  const cancelSave = () => {
    setSaveOpen(false);
    port.cancelDestructive();
  };
  return {
    saveOpen,
    setSaveOpen,
    saving,
    save,
    saveNamed,
    cancelSave,
    replaceProject,
    open,
    openRef,
    svgRef,
    presetRef,
    importText,
    setImportText,
    importWidth,
    setImportWidth,
    importFile,
    readSVG,
    importPreset,
    savePreset,
    library,
    setLibrary,
    showLibrary,
    openSaved,
    importAsRegion: port.mode === 'apply',
    pendingAction: port.pendingAction,
    cancelDestructive: port.cancelDestructive,
    continueDestructive: port.continueDestructive,
  };
}
export type ProjectFiles = ReturnType<typeof useProjectFiles>;
