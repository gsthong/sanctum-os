export interface WindowRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export function desktopBounds(width: number, height: number): WindowRect {
  // Top Waybar (32px) + 8px gap = 40px; Bottom Footer (30px) + 8px gap = 38px (total vertical inset = 78px)
  return {
    x: 8,
    y: 40,
    w: Math.max(1, width - 16),
    h: Math.max(96, height - 78),
  };
}

export function fitWindow(rect: WindowRect, width: number, height: number): WindowRect {
  const area = desktopBounds(width, height);
  const w = Math.min(area.w, Math.max(Math.min(360, area.w), rect.w));
  const h = Math.min(area.h, Math.max(Math.min(240, area.h), rect.h));
  return {
    x: Math.max(area.x, Math.min(rect.x, area.x + area.w - w)),
    y: Math.max(area.y, Math.min(rect.y, area.y + area.h - h)),
    w,
    h,
  };
}

export function tileWindows(ids: string[], width: number, height: number): Record<string, WindowRect> {
  const area = desktopBounds(width, height);
  const result: Record<string, WindowRect> = {};
  const gap = 8;

  if (ids.length === 1) {
    return { [ids[0]]: area };
  }

  if (ids.length <= 3) {
    const masterW = Math.floor((area.w - gap) / 2);
    ids.forEach((id, index) => {
      const count = ids.length - 1;
      const rowH = (area.h - gap * (count - 1)) / count;
      result[id] =
        index === 0
          ? { ...area, w: masterW }
          : {
              x: area.x + masterW + gap,
              y: area.y + (index - 1) * (rowH + gap),
              w: area.w - masterW - gap,
              h: rowH,
            };
    });
    return result;
  }

  const columns = Math.ceil(Math.sqrt(ids.length));
  const rows = Math.ceil(ids.length / columns);
  const cellW = (area.w - gap * (columns - 1)) / columns;
  const cellH = (area.h - gap * (rows - 1)) / rows;
  ids.forEach((id, index) => {
    result[id] = {
      x: area.x + (index % columns) * (cellW + gap),
      y: area.y + Math.floor(index / columns) * (cellH + gap),
      w: cellW,
      h: cellH,
    };
  });
  return result;
}
