import { BrioModelDef, BrioSetDef, ExpansionPackJSON } from '../types/brio';
import { PARTS_CATALOG } from '../data/parts';
import { OFFICIAL_MODELS } from '../data/modelsOfficial';
import { CREATIVE_MODELS } from '../data/modelsCreative';
import { EXPANSION_MODELS } from '../data/modelsExpansion';

export const ALL_BUILTIN_MODELS: BrioModelDef[] = [
  ...CREATIVE_MODELS,
  ...OFFICIAL_MODELS,
  ...EXPANSION_MODELS,
];

export interface ModelCompatibility {
  isBuildable: boolean;
  totalParts: number;
  required: Record<string, number>;
  missing: Array<{ partId: string; needed: number; owned: number; deficit: number }>;
  missingCount: number;
}

/** Computes total bill of materials for a model (3D placed parts + extra fasteners) */
export function getModelBillOfMaterials(model: BrioModelDef): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const p of model.parts) {
    counts[p.partType] = (counts[p.partType] || 0) + 1;
  }
  if (model.extraFasteners) {
    for (const [partId, qty] of Object.entries(model.extraFasteners)) {
      counts[partId] = (counts[partId] || 0) + qty;
    }
  }
  return counts;
}

/** Computes bill of materials for a single assembly step */
export function getStepParts(model: BrioModelDef, step: number): Array<{ partId: string; count: number }> {
  const counts: Record<string, number> = {};
  for (const p of model.parts) {
    if (p.step === step) {
      counts[p.partType] = (counts[p.partType] || 0) + 1;
    }
  }
  return Object.entries(counts)
    .map(([partId, count]) => ({ partId, count }))
    .sort((a, b) => b.count - a.count);
}

/** Aggregates total owned parts across all owned sets + manual user overrides */
export function computeOwnedInventory(
  sets: BrioSetDef[],
  ownedSetCounts: Record<string, number>,
  manualAdjustments: Record<string, number>
): Record<string, number> {
  const totals: Record<string, number> = {};
  for (const setDef of sets) {
    const qty = ownedSetCounts[setDef.id] ?? setDef.defaultOwned;
    if (qty <= 0) continue;
    for (const [partId, count] of Object.entries(setDef.parts)) {
      totals[partId] = (totals[partId] || 0) + count * qty;
    }
  }
  for (const [partId, delta] of Object.entries(manualAdjustments)) {
    totals[partId] = Math.max(0, (totals[partId] || 0) + delta);
  }
  return totals;
}

export function getTotalOwnedPieces(inventory: Record<string, number>): number {
  return Object.values(inventory).reduce((sum, n) => sum + Math.max(0, n), 0);
}

/** Checks whether the user's current inventory can build a given model */
export function checkModelCompatibility(
  model: BrioModelDef,
  ownedInventory: Record<string, number>
): ModelCompatibility {
  const required = getModelBillOfMaterials(model);
  const missing: ModelCompatibility['missing'] = [];
  let totalParts = 0;
  let missingCount = 0;

  for (const [partId, needed] of Object.entries(required)) {
    totalParts += needed;
    const owned = ownedInventory[partId] || 0;
    if (owned < needed) {
      const deficit = needed - owned;
      missing.push({ partId, needed, owned, deficit });
      missingCount += deficit;
    }
  }

  return {
    isBuildable: missing.length === 0,
    totalParts,
    required,
    missing,
    missingCount,
  };
}

/** Validates an uploaded/pasted JSON expansion pack */
export function parseExpansionPackJSON(raw: string): {
  ok: true;
  pack: ExpansionPackJSON;
} | {
  ok: false;
  error: string;
} {
  try {
    const parsed = JSON.parse(raw) as Partial<ExpansionPackJSON>;
    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, error: 'JSON 格式錯誤：根層級必須為物件。' };
    }
    const sets = Array.isArray(parsed.sets) ? parsed.sets : [];
    const models = Array.isArray(parsed.models) ? parsed.models : [];

    if (sets.length === 0 && models.length === 0) {
      return { ok: false, error: '擴充包至少需要包含一個 sets 或 models 定義。' };
    }

    for (const m of models) {
      if (!m.id || !m.name || !Array.isArray(m.parts) || !Array.isArray(m.steps)) {
        return { ok: false, error: `模型「${m?.name || m?.id || '未知'}」缺少必要欄位 (id, name, parts, steps)。` };
      }
      if (!m.category) {
        m.category = 'custom';
      }
      if (!m.cameraPos) m.cameraPos = [7.5, 5.5, 8.0];
      if (!m.cameraTarget) m.cameraTarget = [0, 2.0, 0];
      if (!m.motionGroups) m.motionGroups = [];
    }

    for (const s of sets) {
      if (!s.id || !s.name || !s.parts) {
        return { ok: false, error: `盒組「${s?.name || s?.id || '未知'}」缺少必要欄位 (id, name, parts)。` };
      }
      if (typeof s.defaultOwned !== 'number') s.defaultOwned = 1;
      if (!s.pieceCount) {
        s.pieceCount = Object.values(s.parts).reduce((a, b) => a + b, 0);
      }
    }

    return {
      ok: true,
      pack: {
        version: parsed.version || 1,
        name: parsed.name || '自訂擴充包',
        sets,
        models,
      },
    };
  } catch (err) {
    return {
      ok: false,
      error: `JSON 解析失敗：${err instanceof Error ? err.message : String(err)}`,
    };
  }
}

export function getPartLabel(partId: string): string {
  return PARTS_CATALOG[partId]?.name || partId;
}
