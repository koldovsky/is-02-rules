import { pointFrom, pointRotateRads, round } from "@excalidraw/math";
import { getFlipAdjustedCropPosition, isImageElement } from "@excalidraw/element";

import type { ExcalidrawElement } from "@excalidraw/element/types";
import type { AppState } from "../../types";

type ElementCoordinatesProps = {
  element: ExcalidrawElement;
  appState: AppState;
};

export const ElementCoordinates = ({
  element,
  appState,
}: ElementCoordinatesProps) => {
  const [topLeftX, topLeftY] = pointRotateRads(
    pointFrom(element.x, element.y),
    pointFrom(element.x + element.width / 2, element.y + element.height / 2),
    element.angle,
  );

  let x = round(topLeftX, 2);
  let y = round(topLeftY, 2);

  if (
    appState.croppingElementId === element.id &&
    isImageElement(element) &&
    element.crop
  ) {
    const flipAdjustedPosition = getFlipAdjustedCropPosition(element);

    if (flipAdjustedPosition) {
      x = round(flipAdjustedPosition.x, 2);
      y = round(flipAdjustedPosition.y, 2);
    }
  }

  return (
    <>
      <div>{"X, Y"}</div>
      <div>{`${x}, ${y}`}</div>
    </>
  );
};
