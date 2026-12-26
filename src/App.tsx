import React, { useEffect, useMemo, useState } from 'react';
import {
  Play,
  Square,
  RotateCcw,
  Expand,
  Volume2,
  VolumeX,
  Compass,
  Layers,
  Grid,
  Package,
  Rewind,
  FastForward,
  Sun,
} from 'lucide-react';
import { BrioModelDef, BrioSetDef, ExpansionPackJSON, MotorDirection } from './types/brio';
import { BUILTIN_SETS } from './data/sets';
import {
  ALL_BUILTIN_MODELS,
  checkModelCompatibility,
  computeOwnedInventory,
  getTotalOwnedPieces,
} from './utils/inventory';
import { BrioViewport3D, LightingPreset } from './components/BrioViewport3D';
import { StepGuide } from './components/StepGuide';
import { ModelGallery } from './components/ModelGallery';
import { InventoryManager } from './components/InventoryManager';
import { soundEngine } from './engine/sound';

const STORAGE_KEY = 'brio_motor_studio_state_v1';

interface PersistedState {
  ownedSetCounts: Record<string, number>;
  manualAdjustments: Record<string, number>;
  customSets: BrioSetDef[];
  customModels: BrioModelDef[];
}

function loadPersisted(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        ownedSetCounts: { 'brio-34591': 1 },
        manualAdjustments: {},
        customSets: [],
        customModels: [],
      };
    }
    const p = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ownedSetCounts: p.ownedSetCounts || { 'brio-34591': 1 },
      manualAdjustments: p.manualAdjustments || {},
      customSets: Array.isArray(p.customSets) ? p.customSets : [],
      customModels: Array.isArray(p.customModels) ? p.customModels : [],
    };
  } catch {
    return {
      ownedSetCounts: { 'brio-34591': 1 },
      manualAdjustments: {},
      customSets: [],
      customModels: [],
    };
  }
}

export default function App() {
  const [persisted, setPersisted] = useState<PersistedState>(() => loadPersisted());
  const allSets = useMemo(() => [...BUILTIN_SETS, ...persisted.customSets], [persisted.customSets]);
  const allModels = useMemo(
    () => [...ALL_BUILTIN_MODELS, ...persisted.customModels],
    [persisted.customModels]
  );

  const [selectedModelId, setSelectedModelId] = useState<string>('creative-windmill');
  const [activeTab, setActiveTab] = useState<'guide' | 'models' | 'inventory'>('guide');

  // 3D simulation & assembly controls
  const [activeStep, setActiveStep] = useState<number>(1);
  const [showAllSteps, setShowAllSteps] = useState<boolean>(true);
  const [showGhostFuture, setShowGhostFuture] = useState<boolean>(true);
  const [autoPlaySteps, setAutoPlaySteps] = useState<boolean>(false);
  const [motorDir, setMotorDir] = useState<MotorDirection>(1);
  const [motorSpeed, setMotorSpeed] = useState<number>(1.0);
  const [exploded, setExploded] = useState<boolean>(false);
  const [autoOrbit, setAutoOrbit] = useState<boolean>(false);
  const [soundOn, setSoundOn] = useState<boolean>(false);
  const [lightingPreset, setLightingPreset] = useState<LightingPreset>('woodtable');
  const [resetSignal, setResetSignal] = useState<number>(0);

  const cycleLightingPreset = () => {
    setLightingPreset((cur) =>
      cur === 'woodtable' ? 'studio' : cur === 'studio' ? 'gallery' : 'woodtable'
    );
  };

  const lightingLabel =
    lightingPreset === 'woodtable'
      ? '原木桌'
      : lightingPreset === 'studio'
        ? '棚拍白'
        : '暖展台';

  // Save user inventory & custom packs to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // ignore storage quota
    }
  }, [persisted]);

  const currentModel = useMemo(
    () => allModels.find((m) => m.id === selectedModelId) || allModels[0],
    [allModels, selectedModelId]
  );

  const ownedInventory = useMemo(
    () =>
      computeOwnedInventory(
        allSets,
        persisted.ownedSetCounts,
        persisted.manualAdjustments
      ),
    [allSets, persisted.ownedSetCounts, persisted.manualAdjustments]
  );

  const totalOwnedPieces = useMemo(() => getTotalOwnedPieces(ownedInventory), [ownedInventory]);

  const currentCompatibility = useMemo(
    () => checkModelCompatibility(currentModel, ownedInventory),
    [currentModel, ownedInventory]
  );

  const buildableCount = useMemo(
    () => allModels.filter((m) => checkModelCompatibility(m, ownedInventory).isBuildable).length,
    [allModels, ownedInventory]
  );

  // Auto-play assembly steps interval
  useEffect(() => {
    if (!autoPlaySteps || showAllSteps) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => {
        const next = prev >= currentModel.steps.length ? 1 : prev + 1;
        soundEngine.playWoodClick(460);
        return next;
      });
    }, 2600);
    return () => window.clearInterval(timer);
  }, [autoPlaySteps, showAllSteps, currentModel.steps.length]);

  const handleSelectModel = (model: BrioModelDef) => {
    setSelectedModelId(model.id);
    setActiveStep(1);
    setShowAllSteps(true);
    setAutoPlaySteps(false);
    setExploded(false);
    setMotorDir(1);
    setActiveTab('guide');
    soundEngine.playWoodClick(500);
  };

  const handleStepSelect = (step: number) => {
    setShowAllSteps(false);
    setActiveStep(step);
    soundEngine.playWoodClick(420 + step * 30);
  };

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    soundEngine.setEnabled(next);
    if (next) soundEngine.playWoodClick(520);
  };

  const handleChangeSetCount = (setId: string, delta: number) => {
    setPersisted((prev) => {
      const def = allSets.find((s) => s.id === setId);
      const cur = prev.ownedSetCounts[setId] ?? def?.defaultOwned ?? 0;
      const nextVal = Math.max(0, cur + delta);
      return {
        ...prev,
        ownedSetCounts: { ...prev.ownedSetCounts, [setId]: nextVal },
      };
    });
  };

  const handleAdjustPart = (partId: string, delta: number) => {
    setPersisted((prev) => ({
      ...prev,
      manualAdjustments: {
        ...prev.manualAdjustments,
        [partId]: (prev.manualAdjustments[partId] || 0) + delta,
      },
    }));
  };

  const handleImportPack = (pack: ExpansionPackJSON) => {
    setPersisted((prev) => {
      const existingModelIds = new Set(prev.customModels.map((m) => m.id));
      const newModels = (pack.models || []).filter((m) => !existingModelIds.has(m.id));
      const existingSetIds = new Set(prev.customSets.map((s) => s.id));
      const newSets = (pack.sets || []).filter((s) => !existingSetIds.has(s.id));
      return {
        ...prev,
        customSets: [...prev.customSets, ...newSets],
        customModels: [...prev.customModels, ...newModels],
      };
    });
    if (pack.models && pack.models.length > 0) {
      setSelectedModelId(pack.models[0].id);
      setShowAllSteps(true);
      setActiveStep(1);
      setActiveTab('guide');
    }
  };

  const handleResetInventory = () => {
    setPersisted((prev) => ({
      ...prev,
      ownedSetCounts: { 'brio-34591': 1 },
      manualAdjustments: {},
    }));
  };

  return (
    <div className="app-shell">
      {/* Compact Scandinavian Top Bar */}
      <header className="top-bar">
        <div className="brand-group">
          <div className="brand-mark" aria-hidden="true">
            <span className="brand-bolt">⚡</span>
          </div>
          <div>
            <h1 className="brand-title">BRIO 34591 動力工坊</h1>
            <p className="brand-sub">3D 創意模擬器 · 互動組裝手冊</p>
          </div>
        </div>

        <button
          type="button"
          className="inventory-badge-btn"
          onClick={() => setActiveTab('inventory')}
          title="管理持有零件與擴充盒組"
        >
          <Package size={15} />
          <span className="inv-count">{totalOwnedPieces} 件</span>
          <span className="inv-buildable">可組 {buildableCount}/{allModels.length}</span>
        </button>
      </header>

      {/* Main Split Workspace (Mobile Stacked, Desktop Two-Column) */}
      <main className="studio-workspace">
        {/* Left / Top: Interactive 3D Stage */}
        <section className="stage-column">
          <div className="stage-card">
            {/* Floating Model Header inside Viewport */}
            <div className="stage-overlay-top">
              <div className="stage-model-chip">
                <span className="stage-model-name">{currentModel.name}</span>
                <span className="stage-motion-tag">{currentModel.motionTag}</span>
              </div>

              <div className="stage-tools-cluster">
                <button
                  type="button"
                  className="stage-tool-btn"
                  onClick={cycleLightingPreset}
                  title="切換打光與桌面場景（原木桌 / 棚拍白 / 暖展台）"
                >
                  <Sun size={15} />
                  <span>{lightingLabel}</span>
                </button>
                <button
                  type="button"
                  className={`stage-tool-btn ${exploded ? 'active' : ''}`}
                  onClick={() => setExploded((v) => !v)}
                  title="爆炸拆解視圖"
                >
                  <Expand size={15} />
                  <span>爆炸圖</span>
                </button>
                <button
                  type="button"
                  className={`stage-tool-btn ${autoOrbit ? 'active' : ''}`}
                  onClick={() => setAutoOrbit((v) => !v)}
                  title="自動環繞展示"
                >
                  <Compass size={15} />
                </button>
                <button
                  type="button"
                  className={`stage-tool-btn ${soundOn ? 'active' : ''}`}
                  onClick={handleToggleSound}
                  title="模擬馬達與木件音效"
                >
                  {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
                </button>
                <button
                  type="button"
                  className="stage-tool-btn"
                  onClick={() => setResetSignal((n) => n + 1)}
                  title="重置鏡頭視角"
                >
                  <RotateCcw size={15} />
                </button>
              </div>
            </div>

            {/* WebGL Three.js Canvas */}
            <BrioViewport3D
              model={currentModel}
              activeStep={activeStep}
              showAllSteps={showAllSteps}
              showGhostFuture={showGhostFuture}
              motorDir={motorDir}
              motorSpeed={motorSpeed}
              exploded={exploded}
              autoOrbit={autoOrbit}
              lightingPreset={lightingPreset}
              resetSignal={resetSignal}
            />

            {/* Touch Hint */}
            <div className="stage-gesture-hint">單指拖曳旋轉 · 雙指縮放</div>

            {/* Authentic BRIO 3-Button Motor Controller Bar */}
            <div className="motor-deck">
              <div className="motor-housing-strip">
                <span className="motor-label">馬達控制</span>
                <div className="motor-buttons">
                  <button
                    type="button"
                    className={`motor-btn ${motorDir === -1 ? 'active' : ''}`}
                    onClick={() => {
                      setExploded(false);
                      setMotorDir(-1);
                    }}
                  >
                    <Rewind size={15} />
                    <span>反轉</span>
                  </button>
                  <button
                    type="button"
                    className={`motor-btn stop ${motorDir === 0 ? 'active' : ''}`}
                    onClick={() => setMotorDir(0)}
                  >
                    <Square size={14} />
                    <span>停止</span>
                  </button>
                  <button
                    type="button"
                    className={`motor-btn ${motorDir === 1 ? 'active' : ''}`}
                    onClick={() => {
                      setExploded(false);
                      setMotorDir(1);
                    }}
                  >
                    <Play size={15} />
                    <span>正轉</span>
                  </button>
                </div>
              </div>

              <div className="speed-slider-box">
                <FastForward size={14} />
                <input
                  type="range"
                  min={0.4}
                  max={2.0}
                  step={0.1}
                  value={motorSpeed}
                  onChange={(e) => setMotorSpeed(parseFloat(e.target.value))}
                  aria-label="馬達轉速調整"
                />
                <span className="speed-val">{motorSpeed.toFixed(1)}×</span>
              </div>
            </div>
          </div>
        </section>

        {/* Right / Bottom: Interactive Panel with 3 Tabs */}
        <section className="control-column">
          <nav className="panel-tabs" aria-label="功能切換">
            <button
              type="button"
              className={activeTab === 'guide' ? 'panel-tab active' : 'panel-tab'}
              onClick={() => setActiveTab('guide')}
            >
              <Layers size={16} />
              <span>組裝教學</span>
            </button>
            <button
              type="button"
              className={activeTab === 'models' ? 'panel-tab active' : 'panel-tab'}
              onClick={() => setActiveTab('models')}
            >
              <Grid size={16} />
              <span>創意範例 ({allModels.length})</span>
            </button>
            <button
              type="button"
              className={activeTab === 'inventory' ? 'panel-tab active' : 'panel-tab'}
              onClick={() => setActiveTab('inventory')}
            >
              <Package size={16} />
              <span>零件與擴充</span>
            </button>
          </nav>

          <div className="panel-body">
            {activeTab === 'guide' && (
              <StepGuide
                model={currentModel}
                compatibility={currentCompatibility}
                activeStep={activeStep}
                showAllSteps={showAllSteps}
                showGhostFuture={showGhostFuture}
                autoPlaySteps={autoPlaySteps}
                onSelectStep={handleStepSelect}
                onToggleShowAll={(showAll) => {
                  setShowAllSteps(showAll);
                  if (showAll) setAutoPlaySteps(false);
                }}
                onToggleGhost={() => setShowGhostFuture((v) => !v)}
                onToggleAutoPlay={() => setAutoPlaySteps((v) => !v)}
                onOpenInventory={() => setActiveTab('inventory')}
              />
            )}

            {activeTab === 'models' && (
              <ModelGallery
                models={allModels}
                selectedModelId={currentModel.id}
                ownedInventory={ownedInventory}
                onSelectModel={handleSelectModel}
              />
            )}

            {activeTab === 'inventory' && (
              <InventoryManager
                allSets={allSets}
                ownedSetCounts={persisted.ownedSetCounts}
                manualAdjustments={persisted.manualAdjustments}
                ownedInventory={ownedInventory}
                customModels={persisted.customModels}
                onChangeSetCount={handleChangeSetCount}
                onAdjustPart={handleAdjustPart}
                onImportPack={handleImportPack}
                onResetInventory={handleResetInventory}
              />
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
