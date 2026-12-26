import { BrioModelDef } from '../types/brio';

/**
 * Expansion Showcase models with exact CAD face-to-face stacking clearances
 * and zero physical overlaps across all motion phases.
 */
export const EXPANSION_MODELS: BrioModelDef[] = [
  {
    id: 'expansion-4x4-jeep',
    name: '四輪越野吉普車',
    nameEn: '4-Wheel Off-Road Jeep',
    subtitle: '擴充組合示範 · 56 件 · 需 +1 組輪胎',
    category: 'expansion',
    difficulty: 2,
    motionTag: '四輪穩健越野',
    description:
      '單盒 34591 只有 3 顆輪胎，只要未來再添購 34586 入門組、34587 建築組或 34595 迴力組補齊第 4 顆輪子，就能立刻組出霸氣四輪防滾籠越野車！',
    playIdea: '可到「零件與擴充」分頁勾選 34586 入門組，立刻體驗自動解鎖與零件統計！',
    recommendedSets: ['34586 入門基礎組', '34587 工程建築組'],
    cameraPos: [8.8, 5.8, 9.2],
    cameraTarget: [0.4, 2.4, 0],
    extraFasteners: { connector_peg: 22, hex_nut: 4, bolt_grey: 2 },
    effects: [{ type: 'road_scroll', origin: [0, 0.02, 0], axis: 'x' }],
    motionGroups: [
      {
        id: 'jeep_rear',
        pivot: [-1.50, 1.35, 0],
        type: 'wheelRoll',
        axis: 'z',
        speed: -4.2,
      },
      {
        id: 'jeep_front',
        pivot: [2.55, 1.35, 0],
        type: 'wheelRoll',
        axis: 'z',
        speed: -4.2,
      },
    ],
    steps: [
      {
        step: 1,
        title: '組裝雙後驅越野大輪',
        instruction: '馬達中央插入藍色傳動軸，左右鎖上兩組橡膠輪胎與藍色傳動輪轂。',
      },
      {
        step: 2,
        title: '延伸實木與綠色強化底盤',
        instruction: '使用兩根五孔長木條與兩根綠色七孔長條打造長軸距雙層防撞底盤。',
      },
      {
        step: 3,
        title: '安裝前軸雙獨立輪組 (擴充零件)',
        instruction: '裝入第 3 與第 4 顆輪框與橡膠輪胎（使用擴充盒組輪件），以灰色長螺絲貫穿前軸木塊固定。',
        tip: '這就是單盒 34591 缺少的第 4 顆輪胎！補齊後穩定度大幅升級。',
      },
      {
        step: 4,
        title: '打造防滾籠與探照車頂燈',
        instruction: '用四根木條與黃色連桿架起越野車防滾籠，車頂裝上粉紅與綠色透明圓帽作為雙色探照燈！',
      },
    ],
    parts: [
      // Step 1: Rear drive wheels (hubs z ±0.98, tires z ±1.50)
      { id: 'jp_motor', partType: 'motor_unit', step: 1, pos: [-1.85, 1.35, 0], explode: [-1.2, 0.5, 0] },
      { id: 'jp_axle', partType: 'drive_axle', step: 1, pos: [0, 0, 0], groupId: 'jeep_rear', explode: [0, 0, 1.2] },
      { id: 'jp_hub1', partType: 'motor_hub', step: 1, pos: [0, 0, 0.98], groupId: 'jeep_rear', explode: [0, 0, 1.6] },
      { id: 'jp_hub2', partType: 'motor_hub', step: 1, pos: [0, 0, -0.98], rot: [0, Math.PI, 0], groupId: 'jeep_rear', explode: [0, 0, -1.6] },
      { id: 'jp_rrim1', partType: 'wheel_rim', step: 1, pos: [0, 0, 1.50], groupId: 'jeep_rear', explode: [0, 0, 2.3] },
      { id: 'jp_rtire1', partType: 'rubber_tire', step: 1, pos: [0, 0, 1.50], groupId: 'jeep_rear', explode: [0, 0, 2.7] },
      { id: 'jp_rrim2', partType: 'wheel_rim', step: 1, pos: [0, 0, -1.50], groupId: 'jeep_rear', explode: [0, 0, -2.3] },
      { id: 'jp_rtire2', partType: 'rubber_tire', step: 1, pos: [0, 0, -1.50], groupId: 'jeep_rear', explode: [0, 0, -2.7] },

      // Step 2: Dual-layer chassis cleanly above hubs & motor (g1/2 y=2.54, w1/2 y=3.28, front block y=1.35)
      { id: 'jp_g1', partType: 'green_strip_7', step: 2, pos: [0.45, 2.54, 1.00], explode: [0, 0.5, 1.4] },
      { id: 'jp_g2', partType: 'green_strip_7', step: 2, pos: [0.45, 2.54, -1.00], explode: [0, 0.5, -1.4] },
      { id: 'jp_w1', partType: 'wood_strip_5', step: 2, pos: [-0.05, 3.28, 1.00], explode: [0, 1.0, 1.3] },
      { id: 'jp_w2', partType: 'wood_strip_5', step: 2, pos: [-0.05, 3.28, -1.00], explode: [0, 1.0, -1.3] },
      { id: 'jp_fblk', partType: 'wood_block_2', step: 2, pos: [2.55, 1.35, 0], rot: [0, Math.PI / 2, 0], explode: [1.5, 0, 0] },

      // Step 3: 3rd & 4th wheels (wheelbase 4.05 clears rear tires!) + hood wedges above front axle
      { id: 'jp_frim1', partType: 'wheel_rim', step: 3, pos: [0, 0, 1.50], groupId: 'jeep_front', explode: [1.8, 0, 2.3] },
      { id: 'jp_ftire1', partType: 'rubber_tire', step: 3, pos: [0, 0, 1.50], groupId: 'jeep_front', explode: [1.8, 0, 2.7] },
      { id: 'jp_frim2', partType: 'wheel_rim', step: 3, pos: [0, 0, -1.50], groupId: 'jeep_front', explode: [1.8, 0, -2.3] },
      { id: 'jp_ftire2', partType: 'rubber_tire', step: 3, pos: [0, 0, -1.50], groupId: 'jeep_front', explode: [1.8, 0, -2.7] },
      { id: 'jp_hood1', partType: 'wood_wedge', step: 3, pos: [2.95, 3.38, 0.49], explode: [1.8, 0.9, 0.6] },
      { id: 'jp_hood2', partType: 'wood_wedge', step: 3, pos: [2.95, 3.38, -0.49], explode: [1.8, 0.9, -0.6] },

      // Step 4: Roll cage pillars flush inside beltline (z=±0.54, y=2.54..5.30), roof rails on outside (z=±1.00, y=4.90)
      { id: 'jp_pillar1', partType: 'wood_strip_3', step: 4, pos: [1.30, 3.92, 0.54], rot: [0, 0, Math.PI / 2], explode: [0.8, 1.8, 1.2] },
      { id: 'jp_pillar2', partType: 'wood_strip_3', step: 4, pos: [1.30, 3.92, -0.54], rot: [0, 0, Math.PI / 2], explode: [0.8, 1.8, -1.2] },
      { id: 'jp_pillar3', partType: 'wood_strip_3', step: 4, pos: [-1.40, 3.92, 0.54], rot: [0, 0, Math.PI / 2], explode: [-0.8, 1.8, 1.2] },
      { id: 'jp_pillar4', partType: 'wood_strip_3', step: 4, pos: [-1.40, 3.92, -0.54], rot: [0, 0, Math.PI / 2], explode: [-0.8, 1.8, -1.2] },
      { id: 'jp_roof1', partType: 'wood_strip_4', step: 4, pos: [-0.05, 4.90, 1.00], explode: [0, 2.6, 1.1] },
      { id: 'jp_roof2', partType: 'wood_strip_4', step: 4, pos: [-0.05, 4.90, -1.00], explode: [0, 2.6, -1.1] },
      { id: 'jp_bar', partType: 'yellow_strip_5', step: 4, pos: [1.20, 5.74, 0], rot: [0, Math.PI / 2, 0], scale: [0.55, 1, 1], explode: [0.6, 3.0, 0] },
      { id: 'jp_light1', partType: 'pink_cap', step: 4, pos: [1.62, 5.74, 0.58], rot: [0, Math.PI / 2, 0], explode: [1.2, 3.2, 0.7] },
      { id: 'jp_light2', partType: 'green_cap', step: 4, pos: [1.62, 5.74, -0.58], rot: [0, Math.PI / 2, 0], explode: [1.2, 3.2, -0.7] },
    ],
  },

  {
    id: 'expansion-tower-crane',
    name: '旋轉塔式吊臂起重機',
    nameEn: 'Slewing Tower Crane',
    subtitle: '擴充組合示範 · 75 件 · 需 34587 建築組',
    category: 'expansion',
    difficulty: 3,
    motionTag: '塔頂 360° 吊臂迴轉',
    description:
      '結合 34591 電動馬達與 34587 工程建築組的大量長條與底板，搭建高達 45 公分的超大型工地旋轉塔吊，吊臂尾端還附有實木配重塊！',
    playIdea: '在吊臂前端綁上綿線與小掛鉤，就能把桌上的小積木從左邊旋轉吊運到右邊工地！',
    recommendedSets: ['34587 工程建築組', '34588 創意大師組'],
    cameraPos: [11.8, 9.6, 12.6],
    cameraTarget: [0.8, 5.8, 0],
    extraFasteners: { connector_peg: 34, hex_nut: 8, bolt_grey: 6 },
    motionGroups: [
      {
        id: 'crane_jib',
        pivot: [0, 8.20, 0],
        type: 'spin',
        axis: 'y',
        speed: 0.9,
      },
    ],
    steps: [
      {
        step: 1,
        title: '雙層底板與重型十字地基',
        instruction: '疊合兩塊白色 4×4 底板並加裝四塊厚木塊作為抗傾覆重型地基。',
      },
      {
        step: 2,
        title: '搭建四柱高聳桁架塔身',
        instruction: '使用四根綠色七孔長條與兩根五孔長木條斜撐圍成超高工地塔柱。',
      },
      {
        step: 3,
        title: '塔頂安裝垂直迴轉馬達',
        instruction: '將電動馬達平放於塔頂平台（軸孔朝上），穿入藍色傳動軸與旋轉輪轂。',
      },
      {
        step: 4,
        title: '架設超長水平吊臂與配重尾座',
        instruction: '在旋轉平台上向兩端延伸長木條組成超長吊臂，尾端鎖上雙孔厚木塊配重，前端掛上吊鉤滑輪！',
      },
    ],
    parts: [
      // Step 1: Double base foundation (base1 top 0.34, base2 0.35..0.69, 4 footing blocks on top 0.70..1.64)
      { id: 'tc_base1', partType: 'base_plate', step: 1, pos: [0, 0.17, 0], explode: [0, -1.5, 0] },
      { id: 'tc_base2', partType: 'base_plate', step: 1, pos: [0, 0.52, 0], scale: [0.82, 1, 0.82], explode: [0, -1.0, 0] },
      { id: 'tc_fb1', partType: 'wood_block_2', step: 1, pos: [-1.52, 1.18, 0], rot: [0, Math.PI / 2, 0], explode: [-1.6, -0.5, 0] },
      { id: 'tc_fb2', partType: 'wood_block_2', step: 1, pos: [1.52, 1.18, 0], rot: [0, Math.PI / 2, 0], explode: [1.6, -0.5, 0] },
      { id: 'tc_fb3', partType: 'wood_block_2', step: 1, pos: [0, 1.18, 1.52], explode: [0, -0.5, 1.6] },
      { id: 'tc_fb4', partType: 'wood_block_2', step: 1, pos: [0, 1.18, -1.52], explode: [0, -0.5, -1.6] },

      // Step 2: 4-column tall mast sitting flush on footing blocks (y=1.66..8.30, z=±1.35 clears motor z ±0.88!)
      { id: 'tc_p1', partType: 'green_strip_7', step: 2, pos: [-1.35, 5.00, 1.35], rot: [0, 0, Math.PI / 2], explode: [-1.4, 0, 1.4] },
      { id: 'tc_p2', partType: 'green_strip_7', step: 2, pos: [1.35, 5.00, 1.35], rot: [0, 0, Math.PI / 2], explode: [1.4, 0, 1.4] },
      { id: 'tc_p3', partType: 'green_strip_7', step: 2, pos: [-1.35, 5.00, -1.35], rot: [0, 0, Math.PI / 2], explode: [-1.4, 0, -1.4] },
      { id: 'tc_p4', partType: 'green_strip_7', step: 2, pos: [1.35, 5.00, -1.35], rot: [0, 0, Math.PI / 2], explode: [1.4, 0, -1.4] },
      { id: 'tc_br1', partType: 'wood_strip_5', step: 2, pos: [0, 4.90, 1.78], rot: [0, 0, 0.85], explode: [0, 0, 2.0] },
      { id: 'tc_br2', partType: 'wood_strip_5', step: 2, pos: [0, 4.90, -1.78], rot: [0, 0, -0.85], explode: [0, 0, -2.0] },

      // Step 3: Slewing motor at top (y=7.20 -> 6.43..7.97) + pivot at y=8.20
      { id: 'tc_motor', partType: 'motor_unit', step: 3, pos: [-0.35, 7.20, 0], rot: [Math.PI / 2, 0, 0], explode: [0, 1.5, 0] },
      { id: 'tc_axle', partType: 'drive_axle', step: 3, pos: [0, 0.25, 0], rot: [Math.PI / 2, 0, 0], groupId: 'crane_jib', explode: [0, 2.0, 0] },
      { id: 'tc_hub', partType: 'motor_hub', step: 3, pos: [0, 0.0, 0], rot: [Math.PI / 2, 0, 0], groupId: 'crane_jib', explode: [0, 2.4, 0] },
      { id: 'tc_rim', partType: 'wheel_rim', step: 3, pos: [0, 0.42, 0], rot: [Math.PI / 2, 0, 0], groupId: 'crane_jib', explode: [0, 2.8, 0] },

      // Step 4: Long jib, counterweight & trolley hook stacked cleanly face-to-face!
      { id: 'tc_jib1', partType: 'wood_strip_5', step: 4, pos: [1.65, 1.06, 0.46], groupId: 'crane_jib', explode: [1.5, 3.2, 0.8] },
      { id: 'tc_jib2', partType: 'wood_strip_5', step: 4, pos: [1.65, 1.06, -0.46], groupId: 'crane_jib', explode: [1.5, 3.2, -0.8] },
      { id: 'tc_jib3', partType: 'wood_strip_4', step: 4, pos: [5.15, 1.06, 0], groupId: 'crane_jib', explode: [3.2, 3.2, 0] },
      { id: 'tc_back', partType: 'wood_strip_4', step: 4, pos: [-2.10, 1.06, 0], groupId: 'crane_jib', explode: [-2.0, 3.2, 0] },
      { id: 'tc_cw', partType: 'wood_block_2', step: 4, pos: [-3.35, 0.16, 0], rot: [0, Math.PI / 2, 0], groupId: 'crane_jib', explode: [-3.2, 3.2, 0] },
      { id: 'tc_apex', partType: 'wood_strip_3', step: 4, pos: [0, 2.86, 0], rot: [0, 0, Math.PI / 2], groupId: 'crane_jib', explode: [0, 4.2, 0] },
      { id: 'tc_cable1', partType: 'yellow_strip_5', step: 4, pos: [2.45, 2.86, 0.36], rot: [0, 0, -0.52], groupId: 'crane_jib', explode: [1.5, 4.4, 0.6] },
      { id: 'tc_cable2', partType: 'yellow_strip_5', step: 4, pos: [-1.85, 2.55, -0.36], rot: [0, 0, 0.62], groupId: 'crane_jib', explode: [-1.5, 4.4, -0.6] },
      { id: 'tc_hook_arm', partType: 'black_link_3', step: 4, pos: [6.40, -0.64, 0], rot: [0, 0, Math.PI / 2], groupId: 'crane_jib', explode: [3.6, 2.0, 0] },
      { id: 'tc_hook_cap', partType: 'pink_cap', step: 4, pos: [6.40, -2.18, 0], rot: [Math.PI / 2, 0, 0], groupId: 'crane_jib', explode: [3.6, 1.2, 0] },
      { id: 'tc_beacon', partType: 'green_cap', step: 4, pos: [0, 4.48, 0], rot: [-Math.PI / 2, 0, 0], groupId: 'crane_jib', explode: [0, 5.2, 0] },
    ],
  },
];
