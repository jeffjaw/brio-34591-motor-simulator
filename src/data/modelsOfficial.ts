import { BrioModelDef } from '../types/brio';

export const OFFICIAL_MODELS: BrioModelDef[] = [
  {
    id: 'official-trike',
    name: '三輪動力機車',
    nameEn: 'Motorized Trike',
    subtitle: '原廠手冊預設 · 36 件',
    category: 'official',
    difficulty: 1,
    motionTag: '雙輪驅動前進',
    description:
      '手冊附贈的經典入門款！馬達直驅雙後輪，搭配前傾四孔木條前叉與單輪前導，按下正轉就能在客廳地板直線衝刺。',
    playIdea: '試著在地板用紙膠帶貼出賽道，切換正轉與反轉練習倒車入庫！',
    cameraPos: [7.0, 4.5, 7.6],
    cameraTarget: [0.6, 1.6, 0],
    extraFasteners: { connector_peg: 7, hex_nut: 1, ring_white: 2, ring_black: 2 },
    effects: [{ type: 'road_scroll', origin: [0, 0.02, 0], axis: 'x' }],
    motionGroups: [
      {
        id: 'rear_drive',
        pivot: [0, 1.35, 0],
        type: 'wheelRoll',
        axis: 'z',
        speed: -4.2,
      },
      {
        id: 'front_wheel',
        pivot: [3.45, 1.35, 0],
        type: 'wheelRoll',
        axis: 'z',
        speed: -4.2,
      },
    ],
    steps: [
      {
        step: 1,
        title: '安裝動力後軸與雙後輪',
        instruction: '將藍色傳動軸穿過藍色馬達中央，兩側套上藍色傳動輪轂，再裝上兩組白色輪框與黑色橡膠輪胎。',
        tip: '馬達按鈕朝上，前進箭頭指向車頭方向。',
      },
      {
        step: 2,
        title: '組裝車身黃色側樑',
        instruction: '在馬達兩側鎖上兩條黃色五孔薄連桿，作為連接車尾馬達與車頭龍頭的主支架。',
      },
      {
        step: 3,
        title: '搭建龍頭木塊與把手',
        instruction: '於車架前上方鎖上單孔立方木塊，頂端兩側裝上綠色 L 型轉角當作機車手把，並以黃色/粉紅墊圈修飾。',
      },
      {
        step: 4,
        title: '裝上斜向木條前叉',
        instruction: '以兩根四孔中木條由龍頭斜向下延伸至前輪軸位置，用黑色卡榫固定角度。',
      },
      {
        step: 5,
        title: '鎖上前輪與螺絲軸心',
        instruction: '在前叉末端放入第三組白色輪框與橡膠輪胎，以灰色長螺絲與黑色六角螺母固定（別鎖太緊讓前輪能順暢滾動）。',
      },
    ],
    parts: [
      // Step 1: Motor + Rear drive wheels (exact Z layering: motor ±0.77, hub ±0.98, tire ±1.50)
      { id: 't_motor', partType: 'motor_unit', step: 1, pos: [-0.35, 1.35, 0], explode: [0, 0.8, 0] },
      { id: 't_axle', partType: 'drive_axle', step: 1, pos: [0, 0, 0], groupId: 'rear_drive', explode: [0, 0, 1.2] },
      { id: 't_hub_l', partType: 'motor_hub', step: 1, pos: [0, 0, 0.98], groupId: 'rear_drive', explode: [0, 0, 1.6] },
      { id: 't_hub_r', partType: 'motor_hub', step: 1, pos: [0, 0, -0.98], rot: [0, Math.PI, 0], groupId: 'rear_drive', explode: [0, 0, -1.6] },
      { id: 't_rim_l', partType: 'wheel_rim', step: 1, pos: [0, 0, 1.50], groupId: 'rear_drive', explode: [0, 0, 2.3] },
      { id: 't_tire_l', partType: 'rubber_tire', step: 1, pos: [0, 0, 1.50], groupId: 'rear_drive', explode: [0, 0, 2.7] },
      { id: 't_rim_r', partType: 'wheel_rim', step: 1, pos: [0, 0, -1.50], groupId: 'rear_drive', explode: [0, 0, -2.3] },
      { id: 't_tire_r', partType: 'rubber_tire', step: 1, pos: [0, 0, -1.50], groupId: 'rear_drive', explode: [0, 0, -2.7] },

      // Step 2: Yellow side beams (Z = ±1.06, angled above motor hub and cleanly inside rear tire inner wall 1.23)
      { id: 't_y_l', partType: 'yellow_strip_5', step: 2, pos: [0.15, 2.66, 1.06], rot: [0, 0, 0.36], explode: [0, 1.1, 1.2] },
      { id: 't_y_r', partType: 'yellow_strip_5', step: 2, pos: [0.15, 2.66, -1.06], rot: [0, 0, 0.36], explode: [0, 1.1, -1.2] },
      { id: 't_r_b1', partType: 'ring_blue', step: 2, pos: [-1.68, 1.85, 0.88], explode: [-0.5, 0.5, 1.2] },
      { id: 't_r_b2', partType: 'ring_blue', step: 2, pos: [-1.68, 1.85, -0.88], explode: [-0.5, 0.5, -1.2] },

      // Step 3: Steering head & handlebars (head Z ±0.47, handlebars perched cleanly on top)
      { id: 't_head', partType: 'wood_block_1', step: 3, pos: [1.65, 3.22, 0], explode: [0.5, 1.8, 0] },
      { id: 't_bar_l', partType: 'green_l_bracket', step: 3, pos: [1.55, 4.18, 0.52], rot: [Math.PI / 2, 0, 0], explode: [0.4, 2.2, 1.5] },
      { id: 't_bar_r', partType: 'green_l_bracket', step: 3, pos: [1.55, 4.18, -0.52], rot: [-Math.PI / 2, 0, 0], explode: [0.4, 2.2, -1.5] },
      { id: 't_r_y1', partType: 'ring_yellow', step: 3, pos: [1.65, 3.82, 0], rot: [Math.PI / 2, 0, 0], explode: [0.4, 2.4, 0] },
      { id: 't_r_p1', partType: 'ring_pink', step: 3, pos: [1.65, 3.22, 1.32], explode: [0.4, 1.8, 1.5] },
      { id: 't_r_p2', partType: 'ring_pink', step: 3, pos: [1.65, 3.22, -1.32], explode: [0.4, 1.8, -1.5] },

      // Step 4: Wooden front forks (Z = ±0.70, flush outside t_head ±0.47 & inside yellow beams ±0.94, clears front tire ±0.27)
      { id: 't_fork_l', partType: 'wood_strip_4', step: 4, pos: [2.56, 2.28, 0.70], rot: [0, 0, -0.80], explode: [1.5, 0.8, 1.0] },
      { id: 't_fork_r', partType: 'wood_strip_4', step: 4, pos: [2.56, 2.28, -0.70], rot: [0, 0, -0.80], explode: [1.5, 0.8, -1.0] },

      // Step 5: Front wheel
      { id: 't_f_rim', partType: 'wheel_rim', step: 5, pos: [0, 0, 0], groupId: 'front_wheel', explode: [2.2, 0, 0] },
      { id: 't_f_tire', partType: 'rubber_tire', step: 5, pos: [0, 0, 0], groupId: 'front_wheel', explode: [2.5, 0, 0] },
      { id: 't_f_bolt', partType: 'bolt_grey', step: 5, pos: [3.45, 1.35, 0.48], explode: [2.0, 0, 1.2] },
    ],
  },

  {
    id: 'official-helicopter',
    name: '雙旋翼直升機',
    nameEn: 'Twin-Rotor Helicopter',
    subtitle: '原廠手冊預設 · 64 件',
    category: 'official',
    difficulty: 2,
    motionTag: '頂部主旋翼旋轉',
    description:
      '盒裝中最氣派的 64 件飛行器範例！以長木條組成雪橇起落架，馬達平放隱藏在機身中段，頂部帶動雙層十字大旋翼高速轉動。',
    playIdea: '加上粉紅與綠色墊圈墊高旋翼軸距，旋轉起來更流暢不刮碰機尾！',
    cameraPos: [8.8, 6.4, 9.0],
    cameraTarget: [0.0, 2.6, 0],
    extraFasteners: { connector_peg: 28, ring_pink: 2, ring_yellow: 2 },
    motionGroups: [
      {
        id: 'main_rotor',
        pivot: [0, 3.02, 0],
        type: 'spin',
        axis: 'y',
        speed: 5.5,
      },
    ],
    steps: [
      {
        step: 1,
        title: '組裝雙邊實木起落架',
        instruction: '用兩根五孔長木條當作左右雪橇滑軌，透過兩根白色圓柱套管與上方四孔木條連結成穩固底盤。',
      },
      {
        step: 2,
        title: '安裝機頭與座艙',
        instruction: '在起落架前端裝上兩塊斜角木塊與單孔立方木塊塑造駕駛艙機鼻，鎖上粉紅透明圓帽點綴。',
      },
      {
        step: 3,
        title: '固定平放電動馬達（軸孔朝上）',
        instruction: '將電動馬達主機平放且軸孔朝上固定於起落架中央上方，讓頂部傳動軸能垂直向上伸出。',
        tip: '確認白色開關按鈕露在側邊，方便起飛操作！',
      },
      {
        step: 4,
        title: '延伸黃色尾桁與尾翼',
        instruction: '從馬達後方接出兩根黃色五孔薄連桿向後延伸，尾端裝上三孔短木條垂直尾翼與綠色 L 型轉角。',
      },
      {
        step: 5,
        title: '架設傳動軸與藍色輪轂',
        instruction: '將藍色動力傳動軸插入馬達中心朝上伸出，套上藍色傳動輪轂與白色六孔輪框當作旋翼盤座。',
      },
      {
        step: 6,
        title: '組裝十字雙層主旋翼',
        instruction: '將兩條綠色七孔長條與四根黑色三孔連桿分層十字鎖上旋翼盤，頂端再扣上藍色輪轂即完工起飛！',
      },
    ],
    parts: [
      // Step 1: Landing skids (upright strips at Z=±1.38, sleeves cleanly between Z=-1.12..+1.12)
      { id: 'h_skid_l', partType: 'wood_strip_5', step: 1, pos: [0.1, 0.40, 1.38], explode: [0, -0.8, 1.5] },
      { id: 'h_skid_r', partType: 'wood_strip_5', step: 1, pos: [0.1, 0.40, -1.38], explode: [0, -0.8, -1.5] },
      { id: 'h_slv_1', partType: 'white_sleeve', step: 1, pos: [1.1, 0.40, 0], scale: [1, 1, 2.08], explode: [0, -0.4, 0] },
      { id: 'h_slv_2', partType: 'white_sleeve', step: 1, pos: [-1.0, 0.40, 0], scale: [1, 1, 2.08], explode: [0, -0.4, 0] },
      { id: 'h_strut_l', partType: 'wood_strip_4', step: 1, pos: [0.0, 1.22, 1.38], explode: [0, 0, 1.4] },
      { id: 'h_strut_r', partType: 'wood_strip_4', step: 1, pos: [0.0, 1.22, -1.38], explode: [0, 0, -1.4] },

      // Step 2: Nose cabin (clears motor front x=+1.31 and skids z=±1.17)
      { id: 'h_nose_1', partType: 'wood_wedge', step: 2, pos: [1.96, 1.26, 0.52], explode: [1.5, 0, 0.6] },
      { id: 'h_nose_2', partType: 'wood_wedge', step: 2, pos: [1.96, 1.26, -0.52], explode: [1.5, 0, -0.6] },
      { id: 'h_cockpit', partType: 'wood_block_1', step: 2, pos: [1.92, 2.26, 0], explode: [1.4, 1.0, 0] },
      { id: 'h_nose_cap', partType: 'pink_cap', step: 2, pos: [2.66, 2.26, 0], rot: [0, Math.PI / 2, 0], explode: [2.2, 0.8, 0] },

      // Step 3: Horizontal motor (axle pointing Y at x=0; Y span: 1.23..2.77, Z span: -0.88..+0.88)
      { id: 'h_motor', partType: 'motor_unit', step: 3, pos: [-0.35, 2.00, 0], rot: [Math.PI / 2, 0, 0], explode: [0, 1.2, 0] },

      // Step 4: Tail boom & tail fin (yellow beams at Z=±1.04 clear motor Z ±0.88 and strut top 1.60)
      { id: 'h_tail_l', partType: 'yellow_strip_5', step: 4, pos: [-2.65, 2.24, 1.04], rot: [0, 0, -0.10], explode: [-1.8, 0.6, 0.8] },
      { id: 'h_tail_r', partType: 'yellow_strip_5', step: 4, pos: [-2.65, 2.24, -1.04], rot: [0, 0, -0.10], explode: [-1.8, 0.6, -0.8] },
      { id: 'h_tail_blk', partType: 'wood_block_1', step: 4, pos: [-4.65, 2.46, 0], explode: [-2.6, 0.8, 0] },
      { id: 'h_tail_fin', partType: 'wood_strip_3', step: 4, pos: [-4.95, 3.30, 0.72], rot: [0, 0, 1.28], explode: [-3.0, 1.6, 0.8] },
      { id: 'h_tail_lbr', partType: 'green_l_bracket', step: 4, pos: [-4.72, 3.24, -0.60], explode: [-2.8, 1.2, -1.0] },
      { id: 'h_tail_cap', partType: 'green_cap', step: 4, pos: [-5.40, 2.46, 0], rot: [0, -Math.PI / 2, 0], explode: [-3.2, 0.8, 0] },

      // Step 5: Vertical drive shaft + hub + wheel rim (stacked flush along Y above motor top 2.77)
      { id: 'h_axle', partType: 'drive_axle', step: 5, pos: [0, 0.35, 0], rot: [Math.PI / 2, 0, 0], groupId: 'main_rotor', explode: [0, 1.6, 0] },
      { id: 'h_hub1', partType: 'motor_hub', step: 5, pos: [0, 0.0, 0], rot: [Math.PI / 2, 0, 0], groupId: 'main_rotor', explode: [0, 1.9, 0] },
      { id: 'h_rim1', partType: 'wheel_rim', step: 5, pos: [0, 0.42, 0], rot: [Math.PI / 2, 0, 0], groupId: 'main_rotor', explode: [0, 2.3, 0] },

      // Step 6: Cross rotor blades (stacked cleanly along Y: blade1=0.82, blade2=1.18, links=1.14 / 1.50, hub_top=1.55)
      { id: 'h_blade_1', partType: 'green_strip_7', step: 6, pos: [0, 0.82, 0], rot: [Math.PI / 2, 0, 0], groupId: 'main_rotor', explode: [0, 2.9, 0] },
      { id: 'h_blade_2', partType: 'green_strip_7', step: 6, pos: [0, 1.18, 0], rot: [Math.PI / 2, 0, Math.PI / 2], groupId: 'main_rotor', explode: [0, 3.4, 0] },
      { id: 'h_lnk_1', partType: 'black_link_3', step: 6, pos: [2.15, 1.14, 0], rot: [Math.PI / 2, 0, 0], groupId: 'main_rotor', explode: [1.5, 3.0, 0] },
      { id: 'h_lnk_2', partType: 'black_link_3', step: 6, pos: [-2.15, 1.14, 0], rot: [Math.PI / 2, 0, 0], groupId: 'main_rotor', explode: [-1.5, 3.0, 0] },
      { id: 'h_lnk_3', partType: 'black_link_3', step: 6, pos: [0, 1.50, 2.15], rot: [Math.PI / 2, 0, Math.PI / 2], groupId: 'main_rotor', explode: [0, 3.4, 1.5] },
      { id: 'h_lnk_4', partType: 'black_link_3', step: 6, pos: [0, 1.50, -2.15], rot: [Math.PI / 2, 0, Math.PI / 2], groupId: 'main_rotor', explode: [0, 3.4, -1.5] },
      { id: 'h_hub_top', partType: 'motor_hub', step: 6, pos: [0, 1.56, 0], rot: [Math.PI / 2, 0, 0], groupId: 'main_rotor', explode: [0, 4.0, 0] },
    ],
  },

  {
    id: 'official-flapper',
    name: '曲柄拍翅連桿機',
    nameEn: 'Flapping Crank Linkage',
    subtitle: '原廠手冊預設 · 40 件',
    category: 'official',
    difficulty: 2,
    motionTag: '曲柄連桿擺動',
    description:
      '手冊封底最迷人的機械原理教學組！把馬達的「圓周旋轉」透過白色輪框曲柄與黃色連桿，轉換成兩支木頭翅膀上下拍動的「往復擺動」。',
    playIdea: '適合跟孩子一起觀察四連桿機構，在翅膀上貼上自畫紙蝴蝶翅膀立刻變身電動大蝴蝶！',
    cameraPos: [0.6, 5.4, 10.6],
    cameraTarget: [-0.2, 3.4, 0.4],
    extraFasteners: { connector_peg: 12, hex_nut: 4, bolt_short: 2, ring_pink: 2 },
    motionGroups: [
      {
        id: 'crank_wheel',
        pivot: [0, 4.55, 1.00],
        type: 'spin',
        axis: 'z',
        speed: 3.4,
      },
      {
        id: 'left_wing',
        pivot: [-1.72, 2.80, 1.05],
        type: 'oscillate',
        axis: 'z',
        speed: 3.4,
        amplitude: 0.32,
        phaseOffset: 0,
      },
      {
        id: 'right_wing',
        pivot: [1.02, 2.80, 1.05],
        type: 'oscillate',
        axis: 'z',
        speed: 3.4,
        amplitude: -0.32,
        phaseOffset: 0,
      },
      {
        id: 'left_rod',
        pivot: [-1.45, 3.85, 1.88],
        type: 'translateOsc',
        axis: 'y',
        speed: 3.4,
        amplitude: 0.32,
        phaseOffset: 0,
      },
      {
        id: 'right_rod',
        pivot: [1.15, 3.85, 2.16],
        type: 'translateOsc',
        axis: 'y',
        speed: 3.4,
        amplitude: 0.32,
        phaseOffset: 0,
      },
    ],
    steps: [
      {
        step: 1,
        title: '鎖緊白色底板與木塊基座',
        instruction: '把雙孔厚木塊平鎖在白色 4×4 底板中央，用灰色長螺絲與螺母固定，形成穩固不搖晃的立柱基座。',
      },
      {
        step: 2,
        title: '豎立兩根綠色七孔立柱',
        instruction: '在厚木塊左右兩側垂直鎖上兩根綠色七孔長條，向上插入馬達兩端雙層夾縫作為門型支架。',
      },
      {
        step: 3,
        title: '架設頂部馬達與曲柄轉盤',
        instruction: '把馬達主機固定在兩根綠條上段，穿入藍色傳動軸、藍色輪轂與白色六孔輪框作為旋轉曲柄盤。',
      },
      {
        step: 4,
        title: '裝上左右擺動木條翅膀',
        instruction: '在綠色立柱中段前方鎖上五孔長木條與三孔短木條組成對稱雙翼，樞軸處保留微鬆隙以便自由上下擺動。',
      },
      {
        step: 5,
        title: '連接黃色連桿與彩帽配重',
        instruction: '用兩條黃色五孔薄連桿銜接曲柄輪框邊緣孔洞與雙翼中段，尾端扣上粉紅與綠色透明圓帽，啟動馬達即可看到拍翅！',
        tip: '連桿孔位千萬不要鎖死，要能順暢旋轉喔！',
      },
    ],
    parts: [
      // Step 1: Base plate (top y=0.34) + 2-hole block (y=0.83 -> 0.36..1.30)
      { id: 'f_base', partType: 'base_plate', step: 1, pos: [-0.35, 0.17, 0], explode: [0, -1.2, 0] },
      { id: 'f_blk', partType: 'wood_block_2', step: 1, pos: [-0.35, 0.83, 0], explode: [0, -0.5, 0] },
      { id: 'f_bolt1', partType: 'bolt_grey', step: 1, pos: [-0.85, 0.83, 0.4], explode: [-0.5, -0.5, 1.2] },
      { id: 'f_bolt2', partType: 'bolt_grey', step: 1, pos: [0.15, 0.83, 0.4], explode: [0.5, -0.5, 1.2] },

      // Step 2: Twin green pillars sitting flush on base_plate (y=0.34+3.36=3.70) and slotting into motor open forks!
      { id: 'f_p_l', partType: 'green_strip_7', step: 2, pos: [-1.70, 3.70, 0], rot: [0, 0, Math.PI / 2], explode: [-1.5, 0, 0] },
      { id: 'f_p_r', partType: 'green_strip_7', step: 2, pos: [1.00, 3.70, 0], rot: [0, 0, Math.PI / 2], explode: [1.5, 0, 0] },

      // Step 3: Motor + Crank wheel (motor outer Z ±0.77, hub Z=1.00, wheel Z=1.42 -> 1.21..1.63)
      { id: 'f_motor', partType: 'motor_unit', step: 3, pos: [-0.35, 4.55, 0], explode: [0, 1.5, -1.0] },
      { id: 'f_axle', partType: 'drive_axle', step: 3, pos: [0, 0, -0.4], groupId: 'crank_wheel', explode: [0, 0, 1.2] },
      { id: 'f_hub', partType: 'motor_hub', step: 3, pos: [0, 0, 0.0], groupId: 'crank_wheel', explode: [0, 0, 1.7] },
      { id: 'f_wheel', partType: 'wheel_rim', step: 3, pos: [0, 0, 0.42], groupId: 'crank_wheel', explode: [0, 0, 2.2] },
      { id: 'f_crank_pin', partType: 'yellow_t_pin', step: 3, pos: [0, 0.56, 0.72], groupId: 'crank_wheel', explode: [0, 0.5, 2.6] },

      // Step 4: Left & right flapping wooden wings (Z=1.05 -> 0.84..1.26, sub-wing Z=+0.45 -> 1.29..1.71, shifted outward to clear crank wheel!)
      { id: 'f_wing_l', partType: 'wood_strip_5', step: 4, pos: [-1.70, 0, 0], rot: [0, 0, 0.12], groupId: 'left_wing', explode: [-2.0, 0, 1.0] },
      { id: 'f_wing_l2', partType: 'wood_strip_3', step: 4, pos: [-1.55, 0.42, 0.46], rot: [0, 0, 0.22], groupId: 'left_wing', explode: [-2.2, 0.6, 1.4] },
      { id: 'f_wing_r', partType: 'wood_strip_5', step: 4, pos: [1.70, 0, 0], rot: [0, 0, -0.12], groupId: 'right_wing', explode: [2.0, 0, 1.0] },
      { id: 'f_wing_r2', partType: 'wood_strip_3', step: 4, pos: [1.55, 0.42, 0.46], rot: [0, 0, -0.22], groupId: 'right_wing', explode: [2.2, 0.6, 1.4] },

      // Step 5: Yellow linkage rods (left Z=1.88, right Z=2.16 so they never cross-collide!) + caps outside wing tips
      { id: 'f_rod_l', partType: 'yellow_strip_5', step: 5, pos: [-0.20, 0, 0], rot: [0, 0, 0.42], groupId: 'left_rod', explode: [-1.0, 1.2, 1.8] },
      { id: 'f_rod_r', partType: 'yellow_strip_5', step: 5, pos: [0.20, 0, 0], rot: [0, 0, -0.42], groupId: 'right_rod', explode: [1.0, 1.2, 2.2] },
      { id: 'f_cap_l1', partType: 'pink_cap', step: 5, pos: [-3.60, -0.26, 0.45], groupId: 'left_wing', explode: [-2.6, 0.4, 1.8] },
      { id: 'f_cap_l2', partType: 'green_cap', step: 5, pos: [-2.55, 0.20, 1.38], groupId: 'left_wing', explode: [-0.8, 0.4, 2.4] },
      { id: 'f_cap_r1', partType: 'pink_cap', step: 5, pos: [3.60, -0.26, 0.45], groupId: 'right_wing', explode: [2.6, 0.4, 1.8] },
      { id: 'f_cap_r2', partType: 'green_cap', step: 5, pos: [2.55, 0.20, 1.38], groupId: 'right_wing', explode: [0.8, 0.4, 2.4] },
    ],
  },
];
