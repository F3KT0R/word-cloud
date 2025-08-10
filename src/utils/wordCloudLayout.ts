

export interface WordRect {
  width: number;
  height: number;
  label: string;
}

export interface PlacedWord {
  left: number; // percent
  top: number;  // percent
}

/**
 * Given a list of word rects and a cloud area, returns non-overlapping positions for each word.
 * @param rects Array of {width, height, label}
 * @param cloudW Width of the cloud area in px
 * @param cloudH Height of the cloud area in px
 * @param pad Padding between words in px
 * @returns Array of {left, top} in percent (for CSS)
 */
export function placeWordsNonOverlapping(
  rects: WordRect[],
  cloudW: number,
  cloudH: number,
  pad: number = 12
): PlacedWord[] {
  function isNonOverlapping(
    left: number,
    top: number,
    width: number,
    height: number,
    placed: { left: number; top: number; width: number; height: number }[]
  ) {
    for (let w of placed) {
      if (
        Math.abs(left - w.left) <= (width + w.width) / 2 + pad &&
        Math.abs(top - w.top) <= (height + w.height) / 2 + pad
      ) {
        return false;
      }
    }
    return true;
  }

  const placed: { left: number; top: number; width: number; height: number }[] = [];
  const positions: PlacedWord[] = [];
  for (let i = 0; i < rects.length; i++) {
    const { width, height } = rects[i];
    let tries = 0, found = false, left = 0, top = 0;
    while (tries < 100 && !found) {
      left = Math.random() * (cloudW - width - pad * 2) + pad + width / 2;
      top = Math.random() * (cloudH - height - pad * 2) + pad + height / 2;
      found = isNonOverlapping(left, top, width, height, placed);
      tries++;
    }
    placed.push({ left, top, width, height });
    positions.push({
      left: (left / cloudW) * 100,
      top: (top / cloudH) * 100,
    });
  }
  return positions;
}
