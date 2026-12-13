import * as mainPkg from 'fastorganicchemistry';
import * as irPkg from 'fastorganicchemistry/ir';
import * as svgPkg from 'fastorganicchemistry/svg';
import * as canvasPkg from 'fastorganicchemistry/canvas';
import * as themesPkg from 'fastorganicchemistry/themes';
import * as errorsPkg from 'fastorganicchemistry/errors';
import * as serializationPkg from 'fastorganicchemistry/serialization';
import * as typesPkg from 'fastorganicchemistry/types';

export const MODULE_LOADERS: Record<string, () => Promise<Record<string, unknown>>> = {
  fastorganicchemistry: async () => mainPkg as unknown as Record<string, unknown>,
  'fastorganicchemistry/ir': async () => irPkg as unknown as Record<string, unknown>,
  'fastorganicchemistry/svg': async () => svgPkg as unknown as Record<string, unknown>,
  'fastorganicchemistry/canvas': async () => canvasPkg as unknown as Record<string, unknown>,
  'fastorganicchemistry/themes': async () => themesPkg as unknown as Record<string, unknown>,
  'fastorganicchemistry/errors': async () => errorsPkg as unknown as Record<string, unknown>,
  'fastorganicchemistry/serialization': async () => serializationPkg as unknown as Record<string, unknown>,
  'fastorganicchemistry/types': async () => typesPkg as unknown as Record<string, unknown>,
};

export function safeJsonStringify(value: unknown): string {
  try {
    return JSON.stringify(
      value,
      (_key, v: unknown) => {
        if (typeof v === 'bigint') return `${v.toString()}n`;
        if (typeof v === 'number' && !Number.isFinite(v)) return String(v);
        if (typeof v === 'function') return `[Function ${(v as { name?: string }).name || 'anonymous'}]`;
        return v;
      },
      2,
    );
  } catch (err) {
    return JSON.stringify({ serializationError: err instanceof Error ? err.message : String(err) }, null, 2);
  }
}

export function transformImports(rawCode: string): {
  code: string;
  specifiers: string[];
} {
  const specifiers = new Set<string>();
  const lines = rawCode.split('\n');
  const transformed: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    // Skip pure type-only imports
    if (/^import\s+type\s+/.test(trimmed)) {
      continue;
    }
    const namedMatch = /^import\s+\{([^}]+)\}\s+from\s+['"]([^'"]+)['"]\s*;?$/.exec(trimmed);
    if (namedMatch && namedMatch[1] && namedMatch[2]) {
      const spec = namedMatch[2];
      specifiers.add(spec);
      const bindings = namedMatch[1]
        .split(',')
        .map((part) => part.trim())
        .filter((part) => part.length > 0 && !part.startsWith('type '))
        .map((part) => part.replace(/\s+as\s+/, ': '))
        .join(', ');
      if (bindings.length > 0) {
        transformed.push(`const { ${bindings} } = __modules[${JSON.stringify(spec)}];`);
      }
      continue;
    }
    const nsMatch = /^import\s+\*\s+as\s+([A-Za-z_$][\w$]*)\s+from\s+['"]([^'"]+)['"]\s*;?$/.exec(trimmed);
    if (nsMatch && nsMatch[1] && nsMatch[2]) {
      const spec = nsMatch[2];
      specifiers.add(spec);
      transformed.push(`const ${nsMatch[1]} = __modules[${JSON.stringify(spec)}];`);
      continue;
    }
    transformed.push(line);
  }

  return {
    code: transformed.join('\n'),
    specifiers: [...specifiers],
  };
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function extractMetrics(raw: unknown): Record<string, string | number | boolean | null> {
  const out: Record<string, string | number | boolean | null> = {};
  if (!isPlainRecord(raw)) {
    if (typeof raw === 'string' || typeof raw === 'number' || typeof raw === 'boolean') {
      out['result'] = raw;
    }
    return out;
  }
  const source = isPlainRecord(raw['result']) ? raw['result'] : raw;
  for (const [k, v] of Object.entries(source)) {
    if (k === 'svg' || k === 'scene' || k === 'table' || k === 'swatches') continue;
    if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean' || v === null) {
      out[k] = v;
    } else if (typeof v === 'bigint') {
      out[k] = `${v.toString()}n`;
    } else if (isPlainRecord(v) && typeof v['display'] === 'string') {
      out[k] = v['display'];
    } else if (Array.isArray(v)) {
      out[k] = `${v.length} mục`;
    }
  }
  return out;
}

export async function executeTransformedCode(rawCode: string): Promise<{
  ok: boolean;
  durationMs: number;
  error?: string;
  svg?: string;
  scene?: unknown;
  table?: unknown;
  swatches?: unknown;
  metrics?: Record<string, string | number | boolean | null>;
  data?: unknown;
  jsonText: string;
  logs: string[];
}> {
  const t0 = performance.now();
  const logs: string[] = [];
  try {
    const { code, specifiers } = transformImports(rawCode);
    const modules: Record<string, Record<string, unknown>> = {};
    for (const spec of specifiers) {
      const loader = MODULE_LOADERS[spec];
      if (!loader) {
        throw new Error(`Unsupported module import "${spec}". Allowed: ${Object.keys(MODULE_LOADERS).join(', ')}`);
      }
      modules[spec] = await loader();
    }

    const mockConsole = {
      log: (...args: unknown[]) => logs.push(args.map((a) => (typeof a === 'string' ? a : safeJsonStringify(a))).join(' ')),
      warn: (...args: unknown[]) => logs.push(`[warn] ${args.map(String).join(' ')}`),
      error: (...args: unknown[]) => logs.push(`[error] ${args.map(String).join(' ')}`),
    };

    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor as new (
      ...args: string[]
    ) => (__modules: Record<string, Record<string, unknown>>, console: typeof mockConsole) => Promise<unknown>;

    const runner = new AsyncFunction('__modules', 'console', code);
    const returned = await runner(modules, mockConsole);

    let svg: string | undefined;
    let scene: unknown;
    let table: unknown;
    let swatches: unknown;

    if (typeof returned === 'string' && returned.trim().startsWith('<svg')) {
      svg = returned;
    } else if (isPlainRecord(returned)) {
      if (typeof returned['svg'] === 'string') svg = returned['svg'];
      if (returned['scene'] !== undefined) scene = returned['scene'];
      if (returned['kind'] === 'scene-ir') scene = returned;
      if (returned['table'] !== undefined) table = returned['table'];
      if (returned['kind'] === 'data-table') table = returned;
      if (returned['swatches'] !== undefined) swatches = returned['swatches'];
      if (returned['slots'] !== undefined && returned['meta'] !== undefined) {
        swatches = [returned];
      }
    }

    // Auto-render SVG if scene was returned without explicit svg string
    if (!svg && isPlainRecord(scene) && scene['kind'] === 'scene-ir') {
      svg = svgPkg.renderSvg(scene as unknown as Parameters<typeof svgPkg.renderSvg>[0]);
    }

    const metrics = extractMetrics(returned);
    const jsonText = safeJsonStringify(returned ?? (logs.length > 0 ? { logs } : null));
    const durationMs = Number((performance.now() - t0).toFixed(2));

    const payload: {
      ok: boolean;
      durationMs: number;
      svg?: string;
      scene?: unknown;
      table?: unknown;
      swatches?: unknown;
      metrics?: Record<string, string | number | boolean | null>;
      data?: unknown;
      jsonText: string;
      logs: string[];
    } = {
      ok: true,
      durationMs,
      metrics,
      data: returned,
      jsonText,
      logs,
    };
    if (svg !== undefined) payload.svg = svg;
    if (scene !== undefined) payload.scene = scene;
    if (table !== undefined) payload.table = table;
    if (swatches !== undefined) payload.swatches = swatches;
    return payload;
  } catch (err) {
    const durationMs = Number((performance.now() - t0).toFixed(2));
    const message = err instanceof Error ? err.message : String(err);
    return {
      ok: false,
      durationMs,
      error: message,
      jsonText: safeJsonStringify({ error: message }),
      logs,
    };
  }
}

// Web Worker message listener when instantiated via `new Worker(...)`
if (
  typeof self !== 'undefined' &&
  typeof (self as unknown as { postMessage?: unknown }).postMessage === 'function' &&
  typeof window === 'undefined'
) {
  self.addEventListener('message', async (event: MessageEvent<{ id: number; code: string }>) => {
    const { id, code } = event.data;
    const result = await executeTransformedCode(code);
    // Strip uncloneable values safely before posting
    const safeScene = result.scene !== undefined ? JSON.parse(safeJsonStringify(result.scene)) : undefined;
    const safeTable = result.table !== undefined ? JSON.parse(safeJsonStringify(result.table)) : undefined;
    const safeSwatches = result.swatches !== undefined ? JSON.parse(safeJsonStringify(result.swatches)) : undefined;
    (self as unknown as { postMessage: (msg: unknown) => void }).postMessage({
      id,
      result: {
        ...result,
        scene: safeScene,
        table: safeTable,
        swatches: safeSwatches,
        data: undefined,
      },
    });
  });
}
