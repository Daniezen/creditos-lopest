import { cnPaperRecipes } from "@/design-system/recipes/casa-negocio";

import { ModuleHeader, type ModuleHeaderProps } from "./header/module-header";
import { ModuleState } from "./states/module-state";

/**
 * One tab of Casa y Negocio: the common header, then the warm paper sheet
 * joined to the active folder tab. Pages pass the header's data and put their
 * content inside; an empty sheet keeps its footprint. A month before the
 * module started shows «empieza el…» instead, whatever the tab.
 */
export function ModulePage({
  header,
  children,
}: {
  header: ModuleHeaderProps;
  children?: React.ReactNode;
}) {
  const antes = header.antesDelInicio;
  return (
    <>
      <ModuleHeader {...header} />
      <div className={cnPaperRecipes.sheet}>
        {antes ? (
          <ModuleState
            title={antes.titulo}
            text={antes.texto}
            action={antes.accion}
          />
        ) : (
          (children ?? <div className={cnPaperRecipes.empty} />)
        )}
      </div>
    </>
  );
}
