import clsx from "clsx";

import "./ToolIcon.scss";

import { LockedIcon, UnlockedIcon } from "./icons";

import type { ToolButtonSize } from "./ToolButton";

type LockButtonProps = {
  title?: string;
  name?: string;
  checked: boolean;
  onChange?(): void;
  isMobile?: boolean;
};

const DEFAULT_SIZE: ToolButtonSize = "medium";

const ICONS = {
  CHECKED: LockedIcon,
  UNCHECKED: UnlockedIcon,
};

export const LockButton = ({
  title,
  name,
  checked,
  onChange,
  isMobile,
}: LockButtonProps) => {
  const labelTitle = title ? `${title} — Q` : "Q";
  const icon = checked ? ICONS.CHECKED : ICONS.UNCHECKED;

  return (
    <label
      className={clsx(
        "ToolIcon ToolIcon__lock",
        `ToolIcon_size_${DEFAULT_SIZE}`,
        {
          "is-mobile": isMobile,
        },
      )}
      title={labelTitle}
    >
      <input
        className="ToolIcon_type_checkbox"
        type="checkbox"
        name={name}
        onChange={onChange}
        checked={checked}
        aria-label={title}
        data-testid="toolbar-lock"
      />
      <div className="ToolIcon__icon">{icon}</div>
    </label>
  );
};
