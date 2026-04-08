import clsx from "clsx";

import { CLASSES } from "@excalidraw/common";

import type {
  NonDeletedElementsMap,
  NonDeletedSceneElementsMap,
} from "@excalidraw/element/types";

import { CompactShapeActions, SelectedShapeActions } from "./Actions";
import { Island } from "./Island";
import { useStylesPanelMode } from "./App";

import type { ActionManager } from "../actions/manager";
import type { AppClassProperties, AppState, UIAppState } from "../types";

type ElementPropertiesPanelProps = {
  appState: UIAppState;
  elementsMap: NonDeletedElementsMap | NonDeletedSceneElementsMap;
  renderAction: ActionManager["renderAction"];
  app: AppClassProperties;
  setAppState: React.Component<any, AppState>["setState"];
  maxHeight: number;
};

export const ElementPropertiesPanel = ({
  appState,
  elementsMap,
  renderAction,
  app,
  setAppState,
  maxHeight,
}: ElementPropertiesPanelProps) => {
  const isCompactStylesPanel = useStylesPanelMode() === "compact";

  if (isCompactStylesPanel) {
    return (
      <Island
        className={clsx("compact-shape-actions-island")}
        padding={0}
        style={{ maxHeight: `${maxHeight}px` }}
      >
        <CompactShapeActions
          appState={appState}
          elementsMap={elementsMap}
          renderAction={renderAction}
          app={app}
          setAppState={setAppState}
        />
      </Island>
    );
  }

  return (
    <Island
      className={CLASSES.SHAPE_ACTIONS_MENU}
      padding={2}
      style={{ maxHeight: `${maxHeight}px` }}
    >
      <SelectedShapeActions
        appState={appState}
        elementsMap={elementsMap}
        renderAction={renderAction}
        app={app}
      />
    </Island>
  );
};
