import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  Lightbulb,
  CheckCircle2,
  Eye,
  EyeOff,
  PlayCircle,
  PauseCircle,
} from 'lucide-react';
import { BrioModelDef } from '../types/brio';
import { PARTS_CATALOG } from '../data/parts';
import { getStepParts, ModelCompatibility } from '../utils/inventory';

interface StepGuideProps {
  model: BrioModelDef;
  compatibility: ModelCompatibility;
  activeStep: number;
  showAllSteps: boolean;
  showGhostFuture: boolean;
  autoPlaySteps: boolean;
  onSelectStep: (step: number) => void;
  onToggleShowAll: (showAll: boolean) => void;
  onToggleGhost: () => void;
  onToggleAutoPlay: () => void;
  onOpenInventory: () => void;
}

export const StepGuide: React.FC<StepGuideProps> = ({
  model,
  compatibility,
  activeStep,
  showAllSteps,
  showGhostFuture,
  autoPlaySteps,
  onSelectStep,
  onToggleShowAll,
  onToggleGhost,
  onToggleAutoPlay,
  onOpenInventory,
}) => {
  const totalSteps = model.steps.length;
  const currentStepDef = model.steps.find((s) => s.step === activeStep) || model.steps[0];
  const stepParts = getStepParts(model, activeStep);

  return (
    <div className="guide-panel">
      {/* Missing parts banner if expansion required */}
      {!compatibility.isBuildable && (
        <div className="missing-banner">
          <div className="missing-banner-head">
            <strong>此模型需要擴充零件（缺 {compatibility.missingCount} 件）</strong>
            <button type="button" className="btn-link-inline" onClick={onOpenInventory}>
              前往加入擴充組 →
            </button>
          </div>
          <div className="missing-chips">
            {compatibility.missing.map((m) => (
              <span key={m.partId} className="missing-chip">
                {PARTS_CATALOG[m.partId]?.name || m.partId} 缺 {m.deficit}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Mode Switcher: Step-by-Step vs Full Preview */}
      <div className="guide-mode-bar">
        <div className="segmented-toggle" role="tablist">
          <button
            type="button"
            className={!showAllSteps ? 'seg-btn active' : 'seg-btn'}
            onClick={() => onToggleShowAll(false)}
          >
            <Layers size={15} />
            分步組裝教學
          </button>
          <button
            type="button"
            className={showAllSteps ? 'seg-btn active' : 'seg-btn'}
            onClick={() => onToggleShowAll(true)}
          >
            <CheckCircle2 size={15} />
            完整成品檢視
          </button>
        </div>

        {!showAllSteps && (
          <button
            type="button"
            className={`icon-pill-btn ${showGhostFuture ? 'active' : ''}`}
            onClick={onToggleGhost}
            title="顯示後續步驟半透明輪廓"
          >
            {showGhostFuture ? <Eye size={14} /> : <EyeOff size={14} />}
            <span>輪廓</span>
          </button>
        )}
      </div>

      {!showAllSteps && currentStepDef ? (
        <>
          {/* Step Progress Dots */}
          <div className="step-dots-row">
            {model.steps.map((s) => (
              <button
                key={s.step}
                type="button"
                className={`step-dot ${
                  s.step === activeStep ? 'current' : s.step < activeStep ? 'done' : ''
                }`}
                onClick={() => onSelectStep(s.step)}
                aria-label={`步驟 ${s.step}`}
              >
                {s.step}
              </button>
            ))}
          </div>

          {/* Current Step Instruction Card */}
          <div className="step-card">
            <div className="step-card-header">
              <span className="step-badge">
                STEP {activeStep} / {totalSteps}
              </span>
              <button
                type="button"
                className={`auto-step-btn ${autoPlaySteps ? 'active' : ''}`}
                onClick={onToggleAutoPlay}
              >
                {autoPlaySteps ? <PauseCircle size={15} /> : <PlayCircle size={15} />}
                {autoPlaySteps ? '暫停輪播' : '自動演示'}
              </button>
            </div>
            <h3 className="step-title">{currentStepDef.title}</h3>
            <p className="step-desc">{currentStepDef.instruction}</p>

            {currentStepDef.tip && (
              <div className="step-tip">
                <Lightbulb size={15} />
                <span>{currentStepDef.tip}</span>
              </div>
            )}

            {/* Parts needed for THIS step */}
            <div className="step-parts-section">
              <div className="section-mini-label">本步驟新增零件（3D 中已高亮標示）</div>
              <div className="part-pill-grid">
                {stepParts.map(({ partId, count }) => {
                  const spec = PARTS_CATALOG[partId];
                  return (
                    <div key={partId} className="part-pill">
                      <span
                        className="part-swatch"
                        style={{
                          backgroundColor: spec?.color || '#94A3B8',
                          borderColor: spec?.accentColor || 'rgba(0,0,0,0.14)',
                        }}
                      />
                      <span className="part-pill-name">{spec?.name || partId}</span>
                      <span className="part-pill-qty">×{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Large Thumb-Friendly Step Prev/Next Bar */}
          <div className="step-nav-footer">
            <button
              type="button"
              className="nav-step-btn secondary"
              disabled={activeStep <= 1}
              onClick={() => onSelectStep(Math.max(1, activeStep - 1))}
            >
              <ChevronLeft size={18} />
              上一步
            </button>
            {activeStep < totalSteps ? (
              <button
                type="button"
                className="nav-step-btn primary"
                onClick={() => onSelectStep(Math.min(totalSteps, activeStep + 1))}
              >
                下一步 ({activeStep + 1}/{totalSteps})
                <ChevronRight size={18} />
              </button>
            ) : (
              <button
                type="button"
                className="nav-step-btn success"
                onClick={() => onToggleShowAll(true)}
              >
                <CheckCircle2 size={18} />
                完成組裝 · 啟動測試
              </button>
            )}
          </div>
        </>
      ) : (
        /* Full Model Overview & Complete BOM */
        <div className="full-model-summary">
          <div className="info-block">
            <h3>模型介紹與結構亮點</h3>
            <p>{model.description}</p>
            <div className="play-idea-box">
              <Lightbulb size={16} />
              <div>
                <strong>親子延伸玩法：</strong>
                <span>{model.playIdea}</span>
              </div>
            </div>
          </div>

          <div className="info-block">
            <div className="bom-header">
              <h3>完整零件清單</h3>
              <span className="mono-count">共 {compatibility.totalParts} 件</span>
            </div>
            <div className="part-pill-grid">
              {Object.entries(compatibility.required)
                .sort((a, b) => b[1] - a[1])
                .map(([partId, count]) => {
                  const spec = PARTS_CATALOG[partId];
                  const isMissing = compatibility.missing.some((m) => m.partId === partId);
                  return (
                    <div key={partId} className={`part-pill ${isMissing ? 'deficit' : ''}`}>
                      <span
                        className="part-swatch"
                        style={{
                          backgroundColor: spec?.color || '#94A3B8',
                          borderColor: spec?.accentColor || 'rgba(0,0,0,0.14)',
                        }}
                      />
                      <span className="part-pill-name">{spec?.name || partId}</span>
                      <span className="part-pill-qty">×{count}</span>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
