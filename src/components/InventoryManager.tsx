import React, { useState } from 'react';
import {
  Plus,
  Minus,
  Download,
  Upload,
  PackagePlus,
  RotateCcw,
  Sparkles,
  Check,
  AlertCircle,
} from 'lucide-react';
import { BrioModelDef, BrioSetDef, ExpansionPackJSON } from '../types/brio';
import { PARTS_CATALOG, PART_CATEGORY_LABELS } from '../data/parts';
import { SAMPLE_EXPANSION_PACK } from '../data/sets';
import { parseExpansionPackJSON } from '../utils/inventory';

interface InventoryManagerProps {
  allSets: BrioSetDef[];
  ownedSetCounts: Record<string, number>;
  manualAdjustments: Record<string, number>;
  ownedInventory: Record<string, number>;
  customModels: BrioModelDef[];
  onChangeSetCount: (setId: string, delta: number) => void;
  onAdjustPart: (partId: string, delta: number) => void;
  onImportPack: (pack: ExpansionPackJSON) => void;
  onResetInventory: () => void;
}

export const InventoryManager: React.FC<InventoryManagerProps> = ({
  allSets,
  ownedSetCounts,
  ownedInventory,
  customModels,
  onChangeSetCount,
  onAdjustPart,
  onImportPack,
  onResetInventory,
}) => {
  const [subTab, setSubTab] = useState<'sets' | 'parts' | 'json'>('sets');
  const [jsonInput, setJsonInput] = useState('');
  const [importStatus, setImportStatus] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);

  const handleImport = (rawText: string) => {
    const res = parseExpansionPackJSON(rawText);
    if (!res.ok) {
      setImportStatus({ type: 'err', msg: res.error });
      return;
    }
    onImportPack(res.pack);
    const mCount = res.pack.models?.length || 0;
    const sCount = res.pack.sets?.length || 0;
    setImportStatus({
      type: 'ok',
      msg: `已匯入「${res.pack.name}」：新增 ${mCount} 款 3D 模型、${sCount} 組盒組！`,
    });
    setJsonInput('');
  };

  const handleLoadSample = () => {
    handleImport(JSON.stringify(SAMPLE_EXPANSION_PACK, null, 2));
  };

  const handleExportJSON = () => {
    const payload = {
      version: 1,
      name: '我的 BRIO 零件庫與自訂藍圖備份',
      exportedAt: new Date().toISOString(),
      ownedSetCounts,
      ownedInventory,
      models: customModels,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'brio-34591-expansion-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        handleImport(reader.result);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const partCategories = ['power', 'wheels', 'wood', 'plastic', 'fasteners'] as const;

  return (
    <div className="inventory-panel">
      <div className="subtab-bar">
        <button
          type="button"
          className={subTab === 'sets' ? 'subtab active' : 'subtab'}
          onClick={() => setSubTab('sets')}
        >
          擴充盒組 ({allSets.length})
        </button>
        <button
          type="button"
          className={subTab === 'parts' ? 'subtab active' : 'subtab'}
          onClick={() => setSubTab('parts')}
        >
          零件明細微調
        </button>
        <button
          type="button"
          className={subTab === 'json' ? 'subtab active' : 'subtab'}
          onClick={() => setSubTab('json')}
        >
          JSON 藍圖擴充
        </button>
      </div>

      {subTab === 'sets' && (
        <div className="sets-list">
          <div className="sets-intro">
            <span>未來購買更多 BRIO Builder 盒組時，只要在這裡點「+」即可即時重算可用零件並解鎖更多 3D 組合！</span>
            <button type="button" className="reset-text-btn" onClick={onResetInventory}>
              <RotateCcw size={13} /> 重設為單盒 34591
            </button>
          </div>

          {allSets.map((setDef) => {
            const qty = ownedSetCounts[setDef.id] ?? setDef.defaultOwned;
            return (
              <div key={setDef.id} className={`set-row-card ${qty > 0 ? 'owned' : ''}`}>
                <div className="set-accent-bar" style={{ backgroundColor: setDef.accentColor }} />
                <div className="set-info">
                  <div className="set-title-line">
                    <span className="set-code">#{setDef.code}</span>
                    <strong>{setDef.name}</strong>
                    <span className="set-pieces">{setDef.pieceCount} 件</span>
                  </div>
                  <p className="set-tagline">{setDef.tagline}</p>
                </div>
                <div className="qty-stepper">
                  <button
                    type="button"
                    aria-label={`減少 ${setDef.name}`}
                    disabled={qty <= 0}
                    onClick={() => onChangeSetCount(setDef.id, -1)}
                  >
                    <Minus size={14} />
                  </button>
                  <span className="qty-val">{qty}</span>
                  <button
                    type="button"
                    aria-label={`增加 ${setDef.name}`}
                    onClick={() => onChangeSetCount(setDef.id, 1)}
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {subTab === 'parts' && (
        <div className="parts-inventory-list">
          <p className="parts-hint">
            遺失單一零件或額外補買散件？可直接微調每種零件的實際持有數量。
          </p>
          {partCategories.map((cat) => {
            const items = Object.values(PARTS_CATALOG).filter((p) => p.category === cat);
            return (
              <div key={cat} className="part-cat-group">
                <h4 className="part-cat-heading">{PART_CATEGORY_LABELS[cat]}</h4>
                <div className="part-adjust-grid">
                  {items.map((p) => {
                    const owned = ownedInventory[p.id] || 0;
                    return (
                      <div key={p.id} className="part-adjust-row">
                        <span className="part-swatch" style={{ backgroundColor: p.color }} />
                        <div className="part-adjust-meta">
                          <span className="part-adjust-name">{p.name}</span>
                        </div>
                        <div className="qty-stepper compact">
                          <button
                            type="button"
                            disabled={owned <= 0}
                            onClick={() => onAdjustPart(p.id, -1)}
                          >
                            <Minus size={12} />
                          </button>
                          <span className="qty-val">{owned}</span>
                          <button type="button" onClick={() => onAdjustPart(p.id, 1)}>
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {subTab === 'json' && (
        <div className="json-ext-panel">
          <div className="sample-pack-banner">
            <div>
              <strong>
                <Sparkles size={15} /> 試試動態擴充架構！
              </strong>
              <p>
                所有模型與盒組皆為純資料驅動。點擊下方按鈕即可匯入一組「迷你旋轉木馬台」3D 藍圖，立即體驗免改程式的擴充能力！
              </p>
            </div>
            <button type="button" className="btn-sample-load" onClick={handleLoadSample}>
              <PackagePlus size={16} />
              一鍵載入範例藍圖：旋轉木馬
            </button>
          </div>

          {importStatus && (
            <div className={`import-feedback ${importStatus.type}`}>
              {importStatus.type === 'ok' ? <Check size={16} /> : <AlertCircle size={16} />}
              <span>{importStatus.msg}</span>
            </div>
          )}

          <div className="json-io-box">
            <label htmlFor="expansion-json-textarea" className="section-mini-label">
              貼上自訂擴充包 JSON（支援新增 sets 與 3D animated models）
            </label>
            <textarea
              id="expansion-json-textarea"
              className="json-textarea"
              rows={6}
              placeholder='{"version": 1, "name": "我的擴充包", "models": [...], "sets": [...]}'
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
            />
            <div className="json-actions-row">
              <button
                type="button"
                className="btn-primary-sm"
                disabled={!jsonInput.trim()}
                onClick={() => handleImport(jsonInput)}
              >
                <Upload size={14} /> 匯入貼上的 JSON
              </button>

              <label className="btn-secondary-sm file-upload-label">
                <Upload size={14} /> 選擇 .json 檔案
                <input type="file" accept=".json,application/json" onChange={handleFileUpload} hidden />
              </label>

              <button type="button" className="btn-secondary-sm" onClick={handleExportJSON}>
                <Download size={14} /> 匯出我的備份
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
