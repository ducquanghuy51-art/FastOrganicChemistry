import type { JsApiItem, MweAuditEntry, MweExecutionOutput } from '../types/atlas';
import { executeTransformedCode } from './sandboxWorker';

let workerInstance: Worker | null = null;
let workerFailed = false;
let nextRequestId = 1;
const pending = new Map<
  number,
  { resolve: (out: MweExecutionOutput) => void; timer: ReturnType<typeof setTimeout> }
>();

function getWorker(): Worker | null {
  if (workerFailed || typeof Worker === 'undefined') {
    return null;
  }
  if (!workerInstance) {
    try {
      workerInstance = new Worker(new URL('./sandboxWorker.ts', import.meta.url), {
        type: 'module',
      });
      workerInstance.addEventListener(
        'message',
        (event: MessageEvent<{ id: number; result: MweExecutionOutput }>) => {
          const entry = pending.get(event.data.id);
          if (!entry) return;
          clearTimeout(entry.timer);
          pending.delete(event.data.id);
          entry.resolve(event.data.result);
        },
      );
      workerInstance.addEventListener('error', () => {
        workerFailed = true;
        workerInstance?.terminate();
        workerInstance = null;
      });
    } catch {
      workerFailed = true;
      return null;
    }
  }
  return workerInstance;
}

export async function runMweCode(
  code: string,
  timeoutMs = 4000,
): Promise<MweExecutionOutput> {
  const worker = getWorker();
  if (!worker) {
    return executeTransformedCode(code);
  }

  return new Promise<MweExecutionOutput>((resolve) => {
    const id = nextRequestId++;
    const timer = setTimeout(() => {
      pending.delete(id);
      // Fall back to direct execution if worker timed out during cold init
      void executeTransformedCode(code).then(resolve);
    }, timeoutMs);

    pending.set(id, { resolve, timer });
    try {
      worker.postMessage({ id, code });
    } catch {
      clearTimeout(timer);
      pending.delete(id);
      void executeTransformedCode(code).then(resolve);
    }
  });
}

export async function runAllMwes(
  items: readonly JsApiItem[],
  onProgress?: (completed: number, total: number) => void,
): Promise<{
  total: number;
  passed: number;
  failed: number;
  durationMs: number;
  entries: MweAuditEntry[];
}> {
  const t0 = performance.now();
  const entries: MweAuditEntry[] = [];
  let passed = 0;
  let failed = 0;

  for (let i = 0; i < items.length; i++) {
    const item = items[i]!;
    const out = await executeTransformedCode(item.exampleCode);
    if (out.ok) {
      passed += 1;
    } else {
      failed += 1;
    }
    const entry: MweAuditEntry = {
      apiId: item.id,
      apiName: item.name,
      subpath: item.subpath,
      ok: out.ok,
      durationMs: out.durationMs,
    };
    if (out.error !== undefined) {
      entry.error = out.error;
    }
    entries.push(entry);
    onProgress?.(i + 1, items.length);
  }

  return {
    total: items.length,
    passed,
    failed,
    durationMs: Number((performance.now() - t0).toFixed(1)),
    entries,
  };
}
