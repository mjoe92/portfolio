import React, { useId } from "react";
import { createPortal } from "react-dom";
import "../../style/link-preview.css";

const MAX_HEIGHT = 130;
const MIN_HEIGHT = 60;
const ASPECT_RATIO = 16 / 10;
/** Gap between the link and the window, bridged by the extended underline */
const GAP = 40;
const SCREEN_MARGIN = 8;
const LINE_WIDTH = 2;

export interface PreviewLayout {
  toRight: boolean;
  left: number;
  top: number;
  /** Length of the extended underline: the gap, or more after a short last line */
  extension: number;
  width: number;
  height: number;
  /** Vertical position of the underline within the window */
  lineY: number;
  lineColor: string;
}

/** Places the window to the side of the link with more space; null if it would not fit */
export const calculatePreviewLayout = (text: HTMLElement): PreviewLayout | null => {
  const rect = text.getBoundingClientRect();
  // a wrapped link has one rectangle per line: the underline of the last one is extended
  const lines = text.getClientRects();
  const lastLine = lines[lines.length - 1];
  const screenWidth = document.documentElement.clientWidth;
  const screenHeight = window.innerHeight;

  const spaceRight = screenWidth - rect.right;
  const toRight = spaceRight >= rect.left;
  const space = Math.max(spaceRight, rect.left) - GAP - SCREEN_MARGIN;
  const height = Math.min(MAX_HEIGHT, Math.floor(space / ASPECT_RATIO));
  if (height < MIN_HEIGHT) {
    return null;
  }

  const width = Math.round(height * ASPECT_RATIO);
  const underline = rect.bottom - LINE_WIDTH / 2;
  const lowestTop = screenHeight - SCREEN_MARGIN - height;
  const top = Math.max(SCREEN_MARGIN, Math.min(underline - height / 2, lowestTop));

  return {
    toRight,
    left: toRight ? lastLine.right : rect.left - GAP - width,
    top,
    extension: GAP + (toRight ? rect.right - lastLine.right : lastLine.left - rect.left),
    width,
    height,
    lineY: Math.max(LINE_WIDTH / 2, Math.min(underline - top, height - LINE_WIDTH / 2)),
    lineColor: getComputedStyle(text).getPropertyValue("--link-line-color")
  };
};

const LinkPreview = ({ snapshot, layout }: { snapshot: string, layout: PreviewLayout }) => {
  const maskId = useId();
  const { toRight, left, top, extension, width, height, lineY, lineColor } = layout;

  const totalWidth = extension + width;
  const inset = LINE_WIDTH / 2;
  // drawn from the link outwards, mirrored if the window is on the left side
  const x = (distance: number) => toRight ? distance : totalWidth - distance;
  const near = x(extension + inset);
  const far = x(totalWidth - inset);

  const extensionLine = `M ${ x(0) } ${ lineY } H ${ near }`;
  const upperHalf = `M ${ near } ${ lineY } V ${ inset } H ${ far } V ${ lineY }`;
  const lowerHalf = `M ${ near } ${ lineY } V ${ height - inset } H ${ far } V ${ lineY }`;

  return createPortal(
    <div className="link-preview" style={ { left, top, width: totalWidth, height, color: lineColor } }
         aria-hidden="true">
      <img src={ snapshot } alt=""
           style={ { left: toRight ? extension : 0, width, height, padding: LINE_WIDTH } }/>
      <svg width={ totalWidth } height={ height }>
        {/* the dots can not be drawn progressively, so a growing solid line uncovers them */ }
        <mask id={ maskId } maskUnits="userSpaceOnUse" x={ 0 } y={ 0 } width={ totalWidth } height={ height }>
          <path className="draw-extension" pathLength={ 1 } d={ extensionLine }/>
          <path className="draw-window" pathLength={ 1 } d={ upperHalf }/>
          <path className="draw-window" pathLength={ 1 } d={ lowerHalf }/>
        </mask>
        <g className="dots" mask={ `url(#${ maskId })` }>
          <path d={ extensionLine }/>
          <path d={ upperHalf }/>
          <path d={ lowerHalf }/>
        </g>
      </svg>
    </div>,
    document.body
  );
};

export default LinkPreview;
