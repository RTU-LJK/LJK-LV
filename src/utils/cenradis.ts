// Generic helpers (no app-specific imports)

export function normalizeIndex(idx: string) {
  const trimmed = (idx ?? "").trim();
  const noDot = trimmed.endsWith(".") ? trimmed.slice(0, -1) : trimmed;
  const withDot = noDot + ".";
  return { noDot, withDot };
}

export function formatMoney(n: number) {
  const val = Number.isFinite(n) ? n : 0;
  return val.toLocaleString("lv-LV", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function formatVat(n: number) {
  const val = Number.isFinite(n) ? n : 0;
  return val.toFixed(2);
}

// Generic tree flattener (works for any T that has children: T[])
export function flattenTree<T extends { children: T[] }>(
  nodes: T[],
  level = 1
): Array<{ node: T; level: number }> {
  return nodes.reduce<Array<{ node: T; level: number }>>((acc, node) => {
    acc.push({ node, level });
    if (node.children?.length) acc.push(...flattenTree(node.children, level + 1));
    return acc;
  }, []);
}
