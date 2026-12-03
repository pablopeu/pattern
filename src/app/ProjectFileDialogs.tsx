import { X, Upload } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { SaveDialog } from '../ui/SaveDialog';
import { tr } from '../i18n';
import type { ProjectFiles } from './useProjectFiles';

/** These views receive file workflow state, never the full Studio or geometry. */
export function ProjectFileInputs({ files }: { files: ProjectFiles }) {
  return (
    <>
      <input
        hidden
        ref={files.presetRef}
        type="file"
        accept=".json"
        onChange={async (e) => {
          await files.importPreset(e.target.files?.[0]);
          e.target.value = '';
        }}
      />
      <input
        hidden
        ref={files.openRef}
        type="file"
        accept=".json,application/json"
        onChange={(e) => {
          void files.open(e.target.files?.[0]);
          e.target.value = '';
        }}
      />
      <input
        hidden
        ref={files.svgRef}
        type="file"
        accept=".svg,image/svg+xml"
        onChange={async (e) => {
          await files.readSVG(e.target.files?.[0]);
          e.target.value = '';
        }}
      />
    </>
  );
}

export function ProjectSaveDialogs({ files, name }: { files: ProjectFiles; name: string }) {
  const { saveOpen, setSaveOpen, saving, saveNamed } = files;
  return (
    <>
      {saveOpen && (
        <SaveDialog name={name} onSave={saveNamed} busy={saving} onClose={files.cancelSave} />
      )}
      {files.pendingAction && !saveOpen && (
        <Modal
          label={tr('Conservar el trabajo')}
          className="simple-modal"
          onClose={files.cancelDestructive}
        >
          <section className="small-dialog">
            <h2>{tr('¿Qué querés hacer con el trabajo actual?')}</h2>
            <p>Antes de {files.pendingAction.label}, podés guardar el proyecto editable.</p>
            <div className="save-actions destructive-actions">
              <button autoFocus onClick={files.cancelDestructive}>
                Cancelar
              </button>
              <button onClick={() => setSaveOpen(true)}>{tr('Guardar trabajo y continuar')}</button>
              <button className="danger-text" onClick={() => files.continueDestructive()}>
                Descartar y continuar
              </button>
            </div>
          </section>
        </Modal>
      )}
    </>
  );
}

export function ProjectImportDialogs({ files }: { files: ProjectFiles }) {
  const {
    importText,
    setImportText,
    importWidth,
    setImportWidth,
    importFile,
    library,
    setLibrary,
  } = files;
  return (
    <>
      {importText !== null && (
        <Modal
          label={tr('Importar SVG')}
          className="simple-modal"
          onClose={() => setImportText(null)}
        >
          <section className="small-dialog">
            <header>
              <h2>{tr('Importar geometría')}</h2>
              <button aria-label={tr('Cerrar importación')} onClick={() => setImportText(null)}>
                <X size={19} />
              </button>
            </header>
            <p>
              Si el SVG declara medidas físicas se conservan. Si sólo declara píxeles o viewBox,
              definí su ancho en milímetros.
            </p>
            <label className="text-field">
              <span>Ancho si no hay escala física (mm)</span>
              <input
                aria-label={tr('Ancho físico de importación')}
                type="number"
                min={0.1}
                value={importWidth}
                onChange={(e) => setImportWidth(Number(e.target.value))}
              />
            </label>
            <p className="help-text">
              Destino: {files.importAsRegion ? 'perímetro cerrado' : 'geometría fuente del patrón'}.
              Scripts y recursos activos se eliminan.
            </p>
            <button className="primary-button" onClick={importFile}>
              <Upload size={15} /> Importar SVG
            </button>
          </section>
        </Modal>
      )}
      {library && (
        <Modal
          label={tr('Biblioteca de proyectos')}
          className="simple-modal"
          onClose={() => setLibrary(null)}
        >
          <section className="small-dialog">
            <header>
              <h2>{tr('Tu biblioteca local')}</h2>
              <button aria-label={tr('Cerrar biblioteca')} onClick={() => setLibrary(null)}>
                <X size={19} />
              </button>
            </header>
            <p className="help-text">
              Los ejemplos y los proyectos nuevos no borran tus proyectos anteriores. Exportá JSON
              para llevarlos a otro navegador.
            </p>
            <div className="library-list">
              {library.map((p) => (
                <button key={p.id} onClick={() => void files.openSaved(p.id)}>
                  <span>{p.name}</span>
                  <small>{new Date(p.updatedAt).toLocaleString()}</small>
                </button>
              ))}
            </div>
          </section>
        </Modal>
      )}
    </>
  );
}
