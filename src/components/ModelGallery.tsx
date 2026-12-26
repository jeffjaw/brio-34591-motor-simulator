import React, { useState } from 'react';
import { CheckCircle2, Lock, Sparkles, BookOpen, Puzzle, Wrench } from 'lucide-react';
import { BrioModelDef, ModelCategory } from '../types/brio';
import { checkModelCompatibility } from '../utils/inventory';

interface ModelGalleryProps {
  models: BrioModelDef[];
  selectedModelId: string;
  ownedInventory: Record<string, number>;
  onSelectModel: (model: BrioModelDef) => void;
}

const FILTERS: Array<{ key: 'all' | ModelCategory; label: string }> = [
  { key: 'all', label: '全部範例' },
  { key: 'creative', label: '創意新作' },
  { key: 'official', label: '盒裝預設' },
  { key: 'expansion', label: '擴充示範' },
  { key: 'custom', label: '自訂匯入' },
];

export const ModelGallery: React.FC<ModelGalleryProps> = ({
  models,
  selectedModelId,
  ownedInventory,
  onSelectModel,
}) => {
  const [filter, setFilter] = useState<'all' | ModelCategory>('all');
  const [onlyBuildable, setOnlyBuildable] = useState(false);

  const visibleModels = models.filter((m) => {
    if (filter !== 'all' && m.category !== filter) return false;
    if (onlyBuildable && !checkModelCompatibility(m, ownedInventory).isBuildable) return false;
    return true;
  });

  const renderCategoryBadge = (cat: ModelCategory) => {
    switch (cat) {
      case 'creative':
        return (
          <span className="cat-badge creative">
            <Sparkles size={12} /> 創意新作
          </span>
        );
      case 'official':
        return (
          <span className="cat-badge official">
            <BookOpen size={12} /> 原廠預設
          </span>
        );
      case 'expansion':
        return (
          <span className="cat-badge expansion">
            <Puzzle size={12} /> 擴充示範
          </span>
        );
      case 'custom':
        return (
          <span className="cat-badge custom">
            <Wrench size={12} /> 自訂藍圖
          </span>
        );
    }
  };

  return (
    <div className="gallery-panel">
      <div className="gallery-filter-row">
        <div className="filter-pills">
          {FILTERS.map((f) => {
            const count =
              f.key === 'all'
                ? models.length
                : models.filter((m) => m.category === f.key).length;
            if (f.key === 'custom' && count === 0) return null;
            return (
              <button
                key={f.key}
                type="button"
                className={`filter-pill ${filter === f.key ? 'active' : ''}`}
                onClick={() => setFilter(f.key)}
              >
                {f.label} <span className="filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        <label className="buildable-switch">
          <input
            type="checkbox"
            checked={onlyBuildable}
            onChange={(e) => setOnlyBuildable(e.target.checked)}
          />
          <span>只顯示現有零件可組</span>
        </label>
      </div>

      <div className="model-grid">
        {visibleModels.map((m) => {
          const compat = checkModelCompatibility(m, ownedInventory);
          const isSelected = m.id === selectedModelId;

          return (
            <button
              key={m.id}
              type="button"
              className={`model-card ${isSelected ? 'selected' : ''} ${
                !compat.isBuildable ? 'locked' : ''
              }`}
              onClick={() => onSelectModel(m)}
            >
              <div className="model-card-top">
                {renderCategoryBadge(m.category)}
                <span className={`compat-tag ${compat.isBuildable ? 'ok' : 'need'}`}>
                  {compat.isBuildable ? (
                    <>
                      <CheckCircle2 size={12} /> 可組裝
                    </>
                  ) : (
                    <>
                      <Lock size={12} /> 缺 {compat.missingCount} 件
                    </>
                  )}
                </span>
              </div>

              <div className="model-card-title">{m.name}</div>
              <div className="model-card-motion">{m.motionTag}</div>

              <div className="model-card-meta">
                <span>{compat.totalParts} 件 · {m.steps.length} 步驟</span>
                <span className="stars" aria-label={`難度 ${m.difficulty} 星`}>
                  {'★'.repeat(m.difficulty)}
                  {'☆'.repeat(3 - m.difficulty)}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
