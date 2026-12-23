import React, { useEffect, useRef, useState } from "react";
import { findSnapshot } from "./link-snapshots";
import LinkPreview, { calculatePreviewLayout, PreviewLayout } from "./link-preview";

interface Props {
  link: string;
  name: string;
  className: string;
}

/** Text link, which shows the snapshot of its target page on hover */
const TextLink = ({ link, name, className }: Props) => {
  const textRef = useRef<HTMLSpanElement>(null);
  const [layout, setLayout] = useState<PreviewLayout | null>(null);
  const snapshot = findSnapshot(link);

  const show = () => {
    // touch devices emulate hover on tap
    if (snapshot && window.matchMedia("(hover: hover)").matches) {
      setLayout(calculatePreviewLayout(textRef.current!));
    }
  };
  const hide = () => setLayout(null);

  // the preview is fixed on the screen, so it would lose the link when that moves away
  const isVisible = layout !== null;
  useEffect(() => {
    if (!isVisible) {
      return;
    }

    window.addEventListener("scroll", hide, true);
    window.addEventListener("resize", hide);
    return () => {
      window.removeEventListener("scroll", hide, true);
      window.removeEventListener("resize", hide);
    };
  }, [isVisible]);

  return (
    <a href={ link } target="_blank" rel="noreferrer" onMouseEnter={ show } onMouseLeave={ hide }>
      <span ref={ textRef } className={ className }>{ name }</span>
      { snapshot && layout && <LinkPreview snapshot={ snapshot } layout={ layout }/> }
    </a>
  );
};

export default TextLink;
