export interface LrcLine {
  time: number; // seconds
  text: string;
}

/** Parses LRC text such as "[01:23.45] some line" into sorted, timestamped lines. */
export function parseLrc(source: string): LrcLine[] {
  const lines: LrcLine[] = [];
  for (const raw of source.split(/\r?\n/)) {
    const stamps = [...raw.matchAll(/\[(\d+):(\d+(?:\.\d+)?)\]/g)];
    if (stamps.length === 0) continue;
    const text = raw.replace(/\[[^\]]*\]/g, "").trim();
    for (const stamp of stamps) {
      lines.push({ time: Number(stamp[1]) * 60 + Number(stamp[2]), text });
    }
  }
  return lines.sort((a, b) => a.time - b.time);
}

/** Index of the line that is being sung at `time`, or -1 before the first line. */
export function activeLine(lines: LrcLine[], time: number): number {
  let low = 0;
  let high = lines.length - 1;
  let answer = -1;
  while (low <= high) {
    const mid = (low + high) >> 1;
    if (lines[mid].time <= time) {
      answer = mid;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return answer;
}