/** A small YAML writer for card configs (objects, lists, strings, numbers, booleans, null). */
export function toYaml(v: unknown, indent = 0): string {
  const pad = " ".repeat(indent);
  const scalar = (x: unknown): string => {
    if (x === null || x === undefined) return "null";
    if (typeof x === "number" || typeof x === "boolean") return String(x);
    const s = String(x);
    if (s === "") return '""';
    // Quote anything YAML would read as something else.
    if (/^[\s]|[\s]$|^[-?:,[\]{}#&*!|>'"%@`]|: |\s#|^(true|false|null|yes|no|on|off|~)$|^[-+]?[\d.]+(e[-+]?\d+)?$|\n/i.test(s))
      return JSON.stringify(s);
    return s;
  };
  if (Array.isArray(v)) {
    if (!v.length) return "[]";
    return v
      .map((x) => {
        if (x && typeof x === "object" && !Array.isArray(x) && Object.keys(x).length) {
          const inner = toYaml(x, indent + 2).replace(/^\s+/, "");
          return `${pad}- ${inner}`;
        }
        if (Array.isArray(x) && x.length) return `${pad}-\n${toYaml(x, indent + 2)}`;
        return `${pad}- ${x && typeof x === "object" ? (Array.isArray(x) ? "[]" : "{}") : scalar(x)}`;
      })
      .join("\n");
  }
  if (v && typeof v === "object") {
    const keys = Object.keys(v as object).filter((k) => (v as Record<string, unknown>)[k] !== undefined);
    if (!keys.length) return "{}";
    return keys
      .map((k) => {
        const x = (v as Record<string, unknown>)[k];
        const key = scalar(k);
        if (x && typeof x === "object" && (Array.isArray(x) ? x.length : Object.keys(x).length)) return `${pad}${key}:\n${toYaml(x, indent + 2)}`;
        if (typeof x === "string" && x.includes("\n")) return `${pad}${key}: |-\n${x.split("\n").map((ln) => `${pad}  ${ln}`).join("\n")}`;
        return `${pad}${key}: ${x && typeof x === "object" ? (Array.isArray(x) ? "[]" : "{}") : scalar(x)}`;
      })
      .join("\n");
  }
  return pad + scalar(v);
}
