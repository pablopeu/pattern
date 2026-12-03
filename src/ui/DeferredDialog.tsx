import { useEffect, useState, type ComponentType } from 'react';
import { Modal } from './Modal';
import { tr } from '../i18n';

/** Cache the feature module, never a study or dialog state. An explicit loading
 * state avoids Suspense's minimum fallback delay for small, fast local chunks.
 */
export function deferDialog<Props extends { onClose: () => void }>(
  load: () => Promise<{ default: ComponentType<Props> }>,
): ComponentType<Props> {
  let component: ComponentType<Props> | undefined;
  let pending: Promise<ComponentType<Props>> | undefined;
  const request = () =>
    (pending ??= load().then(
      (module) => {
        component = module.default;
        return component;
      },
      (error) => {
        pending = undefined;
        throw error;
      },
    ));
  return function Deferred(props: Props) {
    const [Ready, setReady] = useState(() => component);
    const [failed, setFailed] = useState(false);
    useEffect(() => {
      let active = true;
      void request().then(
        (loaded) => {
          if (active) setReady(() => loaded);
        },
        () => {
          if (active) setFailed(true);
        },
      );
      return () => {
        active = false;
      };
    }, []);
    if (Ready) return <Ready {...props} />;
    return (
      <Modal
        label={failed ? tr('No se pudo abrir esta función') : tr('Abriendo…')}
        className="simple-modal"
        onClose={props.onClose}
      >
        <section className="small-dialog">
          {failed ? (
            <p role="alert">
              {tr('Guardá el estudio y recargá la página para volver a intentarlo.')}
            </p>
          ) : (
            <p role="status">{tr('Abriendo…')}</p>
          )}
          <button autoFocus onClick={props.onClose}>
            {failed ? tr('Cerrar') : tr('Cancelar')}
          </button>
        </section>
      </Modal>
    );
  };
}
