// Layout maths for the calendar views (no DOM).

// Side-by-side columns for overlapping timed events in one day.
// items: [{ startMin, endMin }]. Returns [{ item, col, cols }] where `cols` is
// how many columns the item's overlapping group is split into.
export function layoutColumns(items, minLength = 25) {
  const list = items
    .map((item, index) => ({ item, index, s: item.startMin, e: Math.max(item.endMin, item.startMin + minLength), col: 0, cols: 1 }))
    .sort((a, b) => a.s - b.s || b.e - a.e || a.index - b.index);

  let cluster = [];
  let colEnds = [];
  let clusterEnd = -Infinity;
  const flush = () => {
    for (const x of cluster) x.cols = colEnds.length || 1;
    cluster = [];
    colEnds = [];
    clusterEnd = -Infinity;
  };

  for (const x of list) {
    if (x.s >= clusterEnd) flush();
    let col = colEnds.findIndex((end) => end <= x.s);
    if (col === -1) {
      col = colEnds.length;
      colEnds.push(x.e);
    } else colEnds[col] = x.e;
    x.col = col;
    cluster.push(x);
    clusterEnd = Math.max(clusterEnd, x.e);
  }
  flush();
  return list.map(({ item, col, cols }) => ({ item, col, cols }));
}

// Rows ("lanes") for bars that span day columns within one week.
// items: [{ startCol, endCol (inclusive), order }]. Sets item.lane.
export function assignLanes(items) {
  const sorted = [...items].sort(
    (a, b) => a.startCol - b.startCol || b.endCol - b.startCol - (a.endCol - a.startCol) || (a.order ?? 0) - (b.order ?? 0)
  );
  const laneEnds = [];
  for (const item of sorted) {
    let lane = laneEnds.findIndex((end) => end < item.startCol);
    if (lane === -1) {
      lane = laneEnds.length;
      laneEnds.push(item.endCol);
    } else laneEnds[lane] = item.endCol;
    item.lane = lane;
  }
  return items;
}

// Snaps a number to a step.
export const snap = (value, step) => Math.round(value / step) * step;
