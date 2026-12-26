import { BrioModelDef } from '../types/brio';

/**
 * Expansion Showcase models that require additional BRIO Builder sets
 * (e.g., 34586 Starter Set or 34587 Construction Set) to demonstrate live
 * inventory checking & set unlock extensibility.
 */
export const EXPANSION_MODELS: BrioModelDef[] = [
  {
    id: 'expansion-4x4-jeep',
    name: '四輪越野吉普車',
    nameEn: '4-Wheel Off-Road Jeep',
    subtitle: '擴充組合示範 · 58 件 · 需 +1 組輪胎',
    category: 'expansion',
    difficulty: 2,
    motionTag: '四輪穩健越野',
    description:
      '單盒 34591 只有 3 顆輪胎，只要未來再添購 34586 入門組、34587 建築組或 34595 迴力組補齊第 4 顆輪子，就能立刻組出霸氣四輪防滾籠越野車！',
    playIdea: '可到「零件與擴充」分頁勾選 34586 入門組，立刻體驗自動解鎖與零件統計！',
    recommendedSets: ['34586 入門基礎組', '34587 工程建築組'],
    cameraPos: [8.0, 5.0, 8.2],
    cameraTarget: [0.3, 1.9, 0],
    extraFasteners: { connector_peg: 22, hex_nut: 4, bolt_grey: 2 },
    effects: [{ type: 'road_scroll', origin: [0, 0.02, 0], axis: 'x' }],
    motionGroups: [
      {
        id: 'jeep_rear',
        pivot: [-1.4, 1.35, 0],
        type: 'wheelRoll',
        axis: 'z',
        speed: -4.2,
      },
      {
        id: 'jeep_front',
        pivot: [2.2, 1.35, 0],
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
      // Step 1: Rear drive wheels
      { id: 'jp_motor', partType: 'motor_unit', step: 1, pos: [-1.75, 1.35, 0], explode: [-1.2, 0.5, 0] },
      { id: 'jp_axle', partType: 'drive_axle', step: 1, pos: [0, 0, 0], groupId: 'jeep_rear', explode: [0, 0, 1.2] },
      { id: 'jp_hub1', partType: 'motor_hub', step: 1, pos: [0, 0, 1.15], groupId: 'jeep_rear', explode: [0, 0, 1.6] },
      { id: 'jp_hub2', partType: 'motor_hub', step: 1, pos: [0, 0, -1.15], rot: [0, Math.PI, 0], groupId: 'jeep_rear', explode: [0, 0, -1.6] },
      { id: 'jp_rrim1', partType: 'wheel_rim', step: 1, pos: [0, 0, 1.55], groupId: 'jeep_rear', explode: [0, 0, 2.3] },
      { id: 'jp_rtire1', partType: 'rubber_tire', step: 1, pos: [0, 0, 1.55], groupId: 'jeep_rear', explode: [0, 0, 2.7] },
      { id: 'jp_rrim2', partType: 'wheel_rim', step: 1, pos: [0, 0, -1.55], groupId: 'jeep_rear', explode: [0, 0, -2.3] },
      { id: 'jp_rtire2', partType: 'rubber_tire', step: 1, pos: [0, 0, -1.55], groupId: 'jeep_rear', explode: [0, 0, -2.7] },

      // Step 2: Dual-layer chassis
      { id: 'jp_g1', partType: 'green_strip_7', step: 2, pos: [0.4, 1.72, 1.0], explode: [0, 0.5, 1.4] },
      { id: 'jp_g2', partType: 'green_strip_7', step: 2, pos: [0.4, 1.72, -1.0], explode: [0, 0.5, -1.4] },
      { id: 'jp_w1', partType: 'wood_strip_5', step: 2, pos: [0.4, 2.22, 0.92], explode: [0, 1.0, 1.3] },
      { id: 'jp_w2', partType: 'wood_strip_5', step: 2, pos: [0.4, 2.22, -0.92], explode: [0, 1.0, -1.3] },
      { id: 'jp_fblk', partType: 'wood_block_2', step: 2, pos: [2.2, 1.35, 0], rot: [0, Math.PI / 2, 0], explode: [1.5, 0, 0] },

      // Step 3: 3rd & 4th wheels (expansion!)
      { id: 'jp_frim1', partType: 'wheel_rim', step: 3, pos: [0, 0, 1.55], groupId: 'jeep_front', explode: [1.8, 0, 2.3] },
      { id: 'jp_ftire1', partType: 'rubber_tire', step: 3, pos: [0, 0, 1.55], groupId: 'jeep_front', explode: [1.8, 0, 2.7] },
      { id: 'jp_frim2', partType: 'wheel_rim', step: 3, pos: [0, 0, -1.55], groupId: 'jeep_front', explode: [1.8, 0, -2.3] },
      { id: 'jp_ftire2', partType: 'rubber_tire', step: 3, pos: [0, 0, -1.55], groupId: 'jeep_front', explode: [1.8, 0, -2.7] },
      { id: 'jp_hood1', partType: 'wood_wedge', step: 3, pos: [2.6, 2.35, 0.48], explode: [1.8, 0.9, 0.6] },
      { id: 'jp_hood2', partType: 'wood_wedge', step: 3, pos: [2.6, 2.35, -0.48], explode: [1.8, 0.9, -0.6] },

      // Step 4: Roll cage & spotlights
      { id: 'jp_pillar1', partType: 'wood_strip_3', step: 4, pos: [1.3, 3.1, 0.92], rot: [0, 0, 1.3], explode: [0.8, 1.8, 1.2] },
      { id: 'jp_pillar2', partType: 'wood_strip_3', step: 4, pos: [1.3, 3.1, -0.92], rot: [0, 0, 1.3], explode: [0.8, 1.8, -1.2] },
      { id: 'jp_pillar3', partType: 'wood_strip_3', step: 4, pos: [-1.1, 3.1, 0.92], rot: [0, 0, 1.7], explode: [-0.8, 1.8, 1.2] },
      { id: 'jp_pillar4', partType: 'wood_strip_3', step: 4, pos: [-1.1, 3.1, -0.92], rot: [0, 0, 1.7], explode: [-0.8, 1.8, -1.2] },
      { id: 'jp_roof1', partType: 'wood_strip_4', step: 4, pos: [0.1, 3.95, 0.92], explode: [0, 2.6, 1.1] },
      { id: 'jp_roof2', partType: 'wood_strip_4', step: 4, pos: [0.1, 3.95, -0.92], explode: [0, 2.6, -1.1] },
      { id: 'jp_bar', partType: 'yellow_strip_5', step: 4, pos: [1.0, 4.15, 0], rot: [0, Math.PI / 2, 0], scale: [0.55, 1, 1], explode: [0.6, 3.0, 0] },
      { id: 'jp_light1', partType: 'pink_cap', step: 4, pos: [1.32, 4.25, 0.55], rot: [0, Math.PI / 2, 0], explode: [1.2, 3.2, 0.7] },
      { id: 'jp_light2', partType: 'green_cap', step: 4, pos: [1.32, 4.25, -0.55], rot: [0, Math.PI / 2, 0], explode: [1.2, 3.2, -0.7] },
    ],
  },

  {
    id: 'expansion-tower-crane',
    name: '旋轉塔式吊臂起重機',
    nameEn: 'Slewing Tower Crane',
    subtitle: '擴充組合示範 · 78 件 · 需 34587 建築組',
    category: 'expansion',
    difficulty: 3,
    motionTag: '塔頂 360° 吊臂迴轉',
    description:
      '結合 34591 電動馬達與 34587 工程建築組的大量長條與底板，搭建高達 45 公分的超大型工地旋轉塔吊，吊臂尾端還附有實木配重塊！',
    playIdea: '在吊臂前端綁上綿線與小掛鉤，就能把桌上的小積木從左邊旋轉吊運到右邊工地！',
    recommendedSets: ['34587 工程建築組', '34588 創意大師組'],
    cameraPos: [10.5, 8.2, 11.2],
    cameraTarget: [0.6, 4.2, 0],
    extraFasteners: { connector_peg: 34, hex_nut: 8, bolt_grey: 6 },
    motionGroups: [
      {
        id: 'crane_jib',
        pivot: [0, 6.2, 0],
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
        instruction: '使用四根綠色七孔長條與四根五孔長木條交錯圍成超高工地塔柱。',
      },
      {
        step: 3,
        title: '塔頂安裝垂直迴轉馬達',
        instruction: '將電動馬達平放於塔頂平台（軸孔朝上），穿入藍色傳動軸與旋轉輪轂。',
      },
      {
        step: 4,
        title: '架設超長水平吊臂與配重尾座',
        instruction: '在旋轉平台上向兩端延伸長木條與綠色長條組成超長吊臂，尾端鎖上雙孔厚木塊配重，前端掛上吊鉤滑輪！',
      },
    ],
    parts: [
      // Step 1: Double base foundation
      { id: 'tc_base1', partType: 'base_plate', step: 1, pos: [0, 0.17, 0], explode: [0, -1.5, 0] },
      { id: 'tc_base2', partType: 'base_plate', step: 1, pos: [0, 0.52, 0], scale: [0.82, 1, 0.82], explode: [0, -1.0, 0] },
      { id: 'tc_fb1', partType: 'wood_block_2', step: 1, pos: [-1.4, 1.0, 0], rot: [0, Math.PI / 2, 0], explode: [-1.6, -0.5, 0] },
      { id: 'tc_fb2', partType: 'wood_block_2', step: 1, pos: [1.4, 1.0, 0], rot: [0, Math.PI / 2, 0], explode: [1.6, -0.5, 0] },
      { id: 'tc_fb3', partType: 'wood_block_2', step: 1, pos: [0, 1.0, 1.4], explode: [0, -0.5, 1.6] },
      { id: 'tc_fb4', partType: 'wood_block_2', step: 1, pos: [0, 1.0, -1.4], explode: [0, -0.5, -1.6] },

      // Step 2: 4-column tall mast
      { id: 'tc_p1', partType: 'green_strip_7', step: 2, pos: [-1.0, 3.6, 1.0], rot: [0, 0, Math.PI / 2], explode: [-1.4, 0, 1.4] },
      { id: 'tc_p2', partType: 'green_strip_7', step: 2, pos: [1.0, 3.6, 1.0], rot: [0, 0, Math.PI / 2], explode: [1.4, 0, 1.4] },
      { id: 'tc_p3', partType: 'green_strip_7', step: 2, pos: [-1.0, 3.6, -1.0], rot: [0, 0, Math.PI / 2], explode: [-1.4, 0, -1.4] },
      { id: 'tc_p4', partType: 'green_strip_7', step: 2, pos: [1.0, 3.6, -1.0], rot: [0, 0, Math.PI / 2], explode: [1.4, 0, -1.4] },
      { id: 'tc_br1', partType: 'wood_strip_5', step: 2, pos: [0, 3.4, 1.15], rot: [0, 0, 0.9], explode: [0, 0, 1.8] },
      { id: 'tc_br2', partType: 'wood_strip_5', step: 2, pos: [0, 3.4, -1.15], rot: [0, 0, -0.9], explode: [0, 0, -1.8] },

      // Step 3: Slewing motor at top
      { id: 'tc_motor', partType: 'motor_unit', step: 3, pos: [-0.35, 5.9, 0], rot: [Math.PI / 2, 0, 0], explode: [0, 1.5, 0] },
      { id: 'tc_axle', partType: 'drive_axle', step: 3, pos: [0, 0.1, 0], rot: [Math.PI / 2, 0, 0], groupId: 'crane_jib', explode: [0, 2.0, 0] },
      { id: 'tc_hub', partType: 'motor_hub', step: 3, pos: [0, 0.85, 0], rot: [Math.PI / 2, 0, 0], groupId: 'crane_jib', explode: [0, 2.4, 0] },
      { id: 'tc_rim', partType: 'wheel_rim', step: 3, pos: [0, 1.15, 0], rot: [Math.PI / 2, 0, 0], groupId: 'crane_jib', explode: [0, 2.8, 0] },

      // Step 4: Long jib, counterweight & trolley hook
      { id: 'tc_jib1', partType: 'wood_strip_5', step: 4, pos: [1.6, 1.45, 0.45], groupId: 'crane_jib', explode: [1.5, 3.2, 0.8] },
      { id: 'tc_jib2', partType: 'wood_strip_5', step: 4, pos: [1.6, 1.45, -0.45], groupId: 'crane_jib', explode: [1.5, 3.2, -0.8] },
      { id: 'tc_jib3', partType: 'wood_strip_4', step: 4, pos: [4.6, 1.45, 0], groupId: 'crane_jib', explode: [3.2, 3.2, 0] },
      { id: 'tc_back', partType: 'wood_strip_4', step: 4, pos: [-1.8, 1.45, 0], groupId: 'crane_jib', explode: [-2.0, 3.2, 0] },
      { id: 'tc_cw', partType: 'wood_block_2', step: 4, pos: [-3.1, 1.45, 0], rot: [0, Math.PI / 2, 0], groupId: 'crane_jib', explode: [-3.2, 3.2, 0] },
      { id: 'tc_apex', partType: 'wood_strip_3', step: 4, pos: [0, 2.6, 0], rot: [0, 0, Math.PI / 2], groupId: 'crane_jib', explode: [0, 4.2, 0] },
      { id: 'tc_cable1', partType: 'yellow_strip_5', step: 4, pos: [2.2, 2.45, 0], rot: [0, 0, -0.46], groupId: 'crane_jib', explode: [1.5, 4.4, 0] },
      { id: 'tc_cable2', partType: 'yellow_strip_5', step: 4, pos: [-1.6, 2.45, 0], rot: [0, 0, 0.56], groupId: 'crane_jib', explode: [-1.5, 4.4, 0] },
      { id: 'tc_hook_arm', partType: 'black_link_3', step: 4, pos: [5.4, 0.35, 0], rot: [0, 0, Math.PI / 2], groupId: 'crane_jib', explode: [3.6, 2.0, 0] },
      { id: 'tc_hook_cap', partType: 'pink_cap', step: 4, pos: [5.4, -0.7, 0], rot: [Math.PI / 2, 0, 0], groupId: 'crane_jib', explode: [3.6, 1.2, 0] },
      { id: 'tc_beacon', partType: 'green_cap', step: 4, pos: [0, 3.7, 0], rot: [Math.PI / 2, 0, 0], groupId: 'crane_jib', explode: [0, 5.2, 0] },
    ],
  },
];
