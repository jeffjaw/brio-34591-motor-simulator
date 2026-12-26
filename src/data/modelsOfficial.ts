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
    extraFasteners: { ring_white: 2, ring_black: 2 },
    effects: [{ type: 'road_scroll', origin: [0, 0.02, 0], axis: 'x' }],
    motionGroups: [
      {
        id: 'rear_drive',
        pivot: [0, 1.37, 0],
        type: 'wheelRoll',
        axis: 'z',
        speed: -4.2,
      },
      {
        id: 'front_wheel',
        pivot: [3.45, 1.37, 0],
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
        title: '組裝車身黃色側樑與卡榫銷',
        instruction: '在馬達兩側以黑色雙頭卡榫銷固定兩條黃色五孔薄連桿，作為連接車尾馬達與車頭龍頭的主支架。',
      },
      {
        step: 3,
        title: '搭建龍頭木塊、把手與固定螺絲',
        instruction: '於車架前上方裝入單孔立方木塊，用長螺絲與六角螺母貫穿鎖固，頂端插上卡榫與綠色 L 型轉角手把。',
      },
      {
        step: 4,
        title: '裝上斜向木條前叉',
        instruction: '以兩根四孔中木條由龍頭斜向下延伸至前輪軸位置，穿入龍頭軸螺栓與黑色卡榫固定角度。',
      },
      {
        step: 5,
        title: '鎖上前輪與螺絲螺母軸心',
        instruction: '在前叉末端放入第三組白色輪框與橡膠輪胎，以灰色長螺絲貫穿並於另一側鎖上黑色六角螺母（保留滑順轉動間隙）。',
      },
    ],
    parts: [
      // Step 1: Motor + Rear drive wheels (exact y = 0.00 ground contact)
      { id: 't_motor', partType: 'motor_unit', step: 1, pos: [-0.35, 1.37, 0], explode: [0, 0.8, 0] },
      { id: 't_axle', partType: 'drive_axle', step: 1, pos: [0, 0, 0], groupId: 'rear_drive', explode: [0, 0, 1.2] },
      { id: 't_hub_l', partType: 'motor_hub', step: 1, pos: [0, 0, 0.98], groupId: 'rear_drive', explode: [0, 0, 1.6] },
      { id: 't_hub_r', partType: 'motor_hub', step: 1, pos: [0, 0, -0.98], rot: [0, Math.PI, 0], groupId: 'rear_drive', explode: [0, 0, -1.6] },
      { id: 't_rim_l', partType: 'wheel_rim', step: 1, pos: [0, 0, 1.50], groupId: 'rear_drive', explode: [0, 0, 2.3] },
      { id: 't_tire_l', partType: 'rubber_tire', step: 1, pos: [0, 0, 1.50], groupId: 'rear_drive', explode: [0, 0, 2.7] },
      { id: 't_rim_r', partType: 'wheel_rim', step: 1, pos: [0, 0, -1.50], groupId: 'rear_drive', explode: [0, 0, -2.3] },
      { id: 't_tire_r', partType: 'rubber_tire', step: 1, pos: [0, 0, -1.50], groupId: 'rear_drive', explode: [0, 0, -2.7] },

      // Step 2: Yellow side beams + visible black snap-pegs into motor fork holes
      { id: 't_y_l', partType: 'yellow_strip_5', step: 2, pos: [0.15, 2.66, 1.06], rot: [0, 0, 0.36], explode: [0, 1.1, 1.2] },
      { id: 't_y_r', partType: 'yellow_strip_5', step: 2, pos: [0.15, 2.66, -1.06], rot: [0, 0, 0.36], explode: [0, 1.1, -1.2] },
      { id: 't_r_b1', partType: 'ring_blue', step: 2, pos: [-1.68, 1.87, 0.88], explode: [-0.5, 0.5, 1.2] },
      { id: 't_r_b2', partType: 'ring_blue', step: 2, pos: [-1.68, 1.87, -0.88], explode: [-0.5, 0.5, -1.2] },
      { id: 't_peg_m1', partType: 'connector_peg', step: 2, pos: [-1.68, 1.87, 0.84], explode: [-0.6, 0.5, 1.7] },
      { id: 't_peg_m2', partType: 'connector_peg', step: 2, pos: [-1.68, 1.87, -0.84], explode: [-0.6, 0.5, -1.7] },

      // Step 3: Steering head, handlebars + clamping bolt & vertical handlebar pegs
      { id: 't_head', partType: 'wood_block_1', step: 3, pos: [1.65, 3.22, 0], explode: [0.5, 1.8, 0] },
      { id: 't_bar_l', partType: 'green_l_bracket', step: 3, pos: [1.55, 4.18, 0.52], rot: [Math.PI / 2, 0, 0], explode: [0.4, 2.2, 1.5] },
      { id: 't_bar_r', partType: 'green_l_bracket', step: 3, pos: [1.55, 4.18, -0.52], rot: [-Math.PI / 2, 0, 0], explode: [0.4, 2.2, -1.5] },
      { id: 't_r_y1', partType: 'ring_yellow', step: 3, pos: [1.65, 3.82, 0], rot: [Math.PI / 2, 0, 0], explode: [0.4, 2.4, 0] },
      { id: 't_r_p1', partType: 'ring_pink', step: 3, pos: [1.65, 3.22, 1.32], explode: [0.4, 1.8, 1.5] },
      { id: 't_r_p2', partType: 'ring_pink', step: 3, pos: [1.65, 3.22, -1.32], explode: [0.4, 1.8, -1.5] },
      { id: 't_peg_h1', partType: 'connector_peg', step: 3, pos: [1.65, 3.82, 0], rot: [Math.PI / 2, 0, 0], explode: [0.4, 2.7, 0] },
      { id: 't_bolt_hd', partType: 'bolt_grey', step: 3, pos: [1.65, 3.22, 1.15], scale: [1, 1, 1.55], explode: [0.5, 1.8, 2.2] },
      { id: 't_nut_hd', partType: 'hex_nut', step: 3, pos: [1.65, 3.22, -1.48], explode: [0.5, 1.8, -2.2] },

      // Step 4: Wooden front forks + mid-fork locking pegs
      { id: 't_fork_l', partType: 'wood_strip_4', step: 4, pos: [2.56, 2.28, 0.70], rot: [0, 0, -0.80], explode: [1.5, 0.8, 1.0] },
      { id: 't_fork_r', partType: 'wood_strip_4', step: 4, pos: [2.56, 2.28, -0.70], rot: [0, 0, -0.80], explode: [1.5, 0.8, -1.0] },
      { id: 't_peg_fk1', partType: 'connector_peg', step: 4, pos: [2.25, 2.58, 0.86], explode: [1.5, 1.0, 1.6] },
      { id: 't_peg_fk2', partType: 'connector_peg', step: 4, pos: [2.25, 2.58, -0.86], explode: [1.5, 1.0, -1.6] },

      // Step 5: Front wheel + full through-bolt & opposite black hex nut
      { id: 't_f_rim', partType: 'wheel_rim', step: 5, pos: [0, 0, 0], groupId: 'front_wheel', explode: [2.2, 0, 0] },
      { id: 't_f_tire', partType: 'rubber_tire', step: 5, pos: [0, 0, 0], groupId: 'front_wheel', explode: [2.5, 0, 0] },
      { id: 't_f_bolt', partType: 'bolt_grey', step: 5, pos: [3.45, 1.37, 0.62], scale: [1, 1, 1.32], explode: [2.0, 0, 1.6] },
      { id: 't_f_nut', partType: 'hex_nut', step: 5, pos: [3.45, 1.37, -1.04], explode: [2.0, 0, -1.6] },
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
    extraFasteners: { connector_peg: 6, ring_pink: 2, ring_yellow: 2 },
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
        instruction: '用兩根五孔長木條當作左右雪橇滑軌，以黑色卡榫銷鎖合白色圓柱套管與上方四孔木條形成穩固底盤。',
      },
      {
        step: 2,
        title: '安裝機頭與座艙',
        instruction: '在起落架前端裝上兩塊斜角木塊與單孔立方木塊，以卡榫銷固定並鎖上粉紅透明圓帽點綴機鼻。',
      },
      {
        step: 3,
        title: '固定平放電動馬達（軸孔朝上）',
        instruction: '將電動馬達主機平放且軸孔朝上固定於起落架中央，在前後夾縫孔插入黑色卡榫銷鎖緊機身。',
        tip: '確認白色開關按鈕露在側邊，方便起飛操作！',
      },
      {
        step: 4,
        title: '延伸黃色尾桁與尾翼',
        instruction: '從馬達後方用卡榫接出兩根黃色五孔薄連桿，尾端以灰色長螺絲與六角螺母鎖固三孔木條尾翼與綠色轉角。',
      },
      {
        step: 5,
        title: '架設傳動軸與藍色輪轂',
        instruction: '將藍色動力傳動軸插入馬達中心朝上伸出，套上藍色傳動輪轂與白色六孔輪框當作旋翼盤座。',
      },
      {
        step: 6,
        title: '組裝十字雙層主旋翼與卡榫',
        instruction: '將兩條綠色七孔長條與四根黑色三孔連桿分層十字鎖上旋翼盤，逐一壓入黑色卡榫銷固定後扣上頂部輪轂！',
      },
    ],
    parts: [
      // Step 1: Landing skids + visible pegs pinning cross sleeves & upper struts (flush against motor flanks)
      { id: 'h_skid_l', partType: 'wood_strip_5', step: 1, pos: [0.1, 0.38, 1.10], explode: [0, -0.8, 1.5] },
      { id: 'h_skid_r', partType: 'wood_strip_5', step: 1, pos: [0.1, 0.38, -1.10], explode: [0, -0.8, -1.5] },
      { id: 'h_slv_1', partType: 'white_sleeve', step: 1, pos: [1.1, 0.38, 0], scale: [1, 1, 1.56], explode: [0, -0.4, 0] },
      { id: 'h_slv_2', partType: 'white_sleeve', step: 1, pos: [-1.0, 0.38, 0], scale: [1, 1, 1.56], explode: [0, -0.4, 0] },
      { id: 'h_strut_l', partType: 'wood_strip_4', step: 1, pos: [0.0, 1.18, 1.10], explode: [0, 0, 1.4] },
      { id: 'h_strut_r', partType: 'wood_strip_4', step: 1, pos: [0.0, 1.18, -1.10], explode: [0, 0, -1.4] },
      { id: 'h_peg_s1', partType: 'connector_peg', step: 1, pos: [1.1, 0.38, 1.06], explode: [0.5, -0.5, 2.0] },
      { id: 'h_peg_s2', partType: 'connector_peg', step: 1, pos: [1.1, 0.38, -1.06], explode: [0.5, -0.5, -2.0] },
      { id: 'h_peg_s3', partType: 'connector_peg', step: 1, pos: [-1.0, 0.38, 1.06], explode: [-0.5, -0.5, 2.0] },
      { id: 'h_peg_s4', partType: 'connector_peg', step: 1, pos: [-1.0, 0.38, -1.06], explode: [-0.5, -0.5, -2.0] },
      { id: 'h_peg_st1', partType: 'connector_peg', step: 1, pos: [1.1, 0.78, 1.10], rot: [Math.PI / 2, 0, 0], explode: [0.4, 0, 2.0] },
      { id: 'h_peg_st2', partType: 'connector_peg', step: 1, pos: [-1.0, 0.78, 1.10], rot: [Math.PI / 2, 0, 0], explode: [-0.4, 0, 2.0] },
      { id: 'h_peg_st3', partType: 'connector_peg', step: 1, pos: [1.1, 0.78, -1.10], rot: [Math.PI / 2, 0, 0], explode: [0.4, 0, -2.0] },
      { id: 'h_peg_st4', partType: 'connector_peg', step: 1, pos: [-1.0, 0.78, -1.10], rot: [Math.PI / 2, 0, 0], explode: [-0.4, 0, -2.0] },

      // Step 2: Nose cabin seated flush against motor front & struts + connecting pegs
      { id: 'h_nose_1', partType: 'wood_wedge', step: 2, pos: [1.84, 1.24, 0.48], explode: [1.5, 0, 0.6] },
      { id: 'h_nose_2', partType: 'wood_wedge', step: 2, pos: [1.84, 1.24, -0.48], explode: [1.5, 0, -0.6] },
      { id: 'h_cockpit', partType: 'wood_block_1', step: 2, pos: [1.80, 2.22, 0], explode: [1.4, 1.0, 0] },
      { id: 'h_nose_cap', partType: 'pink_cap', step: 2, pos: [2.50, 2.22, 0], rot: [0, Math.PI / 2, 0], explode: [2.2, 0.8, 0] },
      { id: 'h_peg_n1', partType: 'connector_peg', step: 2, pos: [1.80, 1.74, 0.34], rot: [Math.PI / 2, 0, 0], explode: [1.6, 0.6, 0.7] },
      { id: 'h_peg_n2', partType: 'connector_peg', step: 2, pos: [1.80, 1.74, -0.34], rot: [Math.PI / 2, 0, 0], explode: [1.6, 0.6, -0.7] },

      // Step 3: Horizontal motor pinned directly into left/right landing struts via 4 horizontal mounting pegs!
      { id: 'h_motor', partType: 'motor_unit', step: 3, pos: [-0.35, 2.00, 0], rot: [Math.PI / 2, 0, 0], explode: [0, 1.2, 0] },
      { id: 'h_peg_m1', partType: 'connector_peg', step: 3, pos: [-1.50, 1.40, 0.90], explode: [-0.8, 1.2, 1.8] },
      { id: 'h_peg_m2', partType: 'connector_peg', step: 3, pos: [-1.50, 1.40, -0.90], explode: [-0.8, 1.2, -1.8] },
      { id: 'h_peg_m3', partType: 'connector_peg', step: 3, pos: [0.98, 1.40, 0.90], explode: [0.8, 1.2, 1.8] },
      { id: 'h_peg_m4', partType: 'connector_peg', step: 3, pos: [0.98, 1.40, -0.90], explode: [0.8, 1.2, -1.8] },

      // Step 4: Tail boom & tail fin + clamping tail bolt, hex nut & flush tail bracket/cap
      { id: 'h_tail_l', partType: 'yellow_strip_5', step: 4, pos: [-2.65, 2.24, 1.02], rot: [0, 0, -0.10], explode: [-1.8, 0.6, 0.8] },
      { id: 'h_tail_r', partType: 'yellow_strip_5', step: 4, pos: [-2.65, 2.24, -1.02], rot: [0, 0, -0.10], explode: [-1.8, 0.6, -0.8] },
      { id: 'h_tail_blk', partType: 'wood_block_1', step: 4, pos: [-4.65, 2.46, 0], explode: [-2.6, 0.8, 0] },
      { id: 'h_tail_fin', partType: 'wood_strip_3', step: 4, pos: [-4.95, 3.30, 0.72], rot: [0, 0, 1.28], explode: [-3.0, 1.6, 0.8] },
      { id: 'h_tail_lbr', partType: 'green_l_bracket', step: 4, pos: [-4.65, 3.18, -0.24], explode: [-2.8, 1.2, -1.0] },
      { id: 'h_tail_cap', partType: 'green_cap', step: 4, pos: [-5.34, 2.46, 0], rot: [0, -Math.PI / 2, 0], explode: [-3.2, 0.8, 0] },
      { id: 'h_peg_t1', partType: 'connector_peg', step: 4, pos: [-1.15, 2.14, 0.86], explode: [-1.4, 0.8, 1.6] },
      { id: 'h_peg_t2', partType: 'connector_peg', step: 4, pos: [-1.15, 2.14, -0.86], explode: [-1.4, 0.8, -1.6] },
      { id: 'h_bolt_t', partType: 'bolt_grey', step: 4, pos: [-4.65, 2.46, 0.90], scale: [1, 1, 1.45], explode: [-2.8, 0.8, 1.8] },
      { id: 'h_nut_t', partType: 'hex_nut', step: 4, pos: [-4.65, 2.46, -1.26], explode: [-2.8, 0.8, -1.8] },

      // Step 5: Vertical drive shaft + hub + wheel rim
      { id: 'h_axle', partType: 'drive_axle', step: 5, pos: [0, 0.35, 0], rot: [Math.PI / 2, 0, 0], groupId: 'main_rotor', explode: [0, 1.6, 0] },
      { id: 'h_hub1', partType: 'motor_hub', step: 5, pos: [0, 0.0, 0], rot: [Math.PI / 2, 0, 0], groupId: 'main_rotor', explode: [0, 1.9, 0] },
      { id: 'h_rim1', partType: 'wheel_rim', step: 5, pos: [0, 0.42, 0], rot: [Math.PI / 2, 0, 0], groupId: 'main_rotor', explode: [0, 2.3, 0] },

      // Step 6: Cross rotor blades + 8 visible vertical snap-pegs locking blades & reinforcement links!
      { id: 'h_blade_1', partType: 'green_strip_7', step: 6, pos: [0, 0.82, 0], rot: [Math.PI / 2, 0, 0], groupId: 'main_rotor', explode: [0, 2.9, 0] },
      { id: 'h_blade_2', partType: 'green_strip_7', step: 6, pos: [0, 1.18, 0], rot: [Math.PI / 2, 0, Math.PI / 2], groupId: 'main_rotor', explode: [0, 3.4, 0] },
      { id: 'h_lnk_1', partType: 'black_link_3', step: 6, pos: [2.15, 1.14, 0], rot: [Math.PI / 2, 0, 0], groupId: 'main_rotor', explode: [1.5, 3.0, 0] },
      { id: 'h_lnk_2', partType: 'black_link_3', step: 6, pos: [-2.15, 1.14, 0], rot: [Math.PI / 2, 0, 0], groupId: 'main_rotor', explode: [-1.5, 3.0, 0] },
      { id: 'h_lnk_3', partType: 'black_link_3', step: 6, pos: [0, 1.50, 2.15], rot: [Math.PI / 2, 0, Math.PI / 2], groupId: 'main_rotor', explode: [0, 3.4, 1.5] },
      { id: 'h_lnk_4', partType: 'black_link_3', step: 6, pos: [0, 1.50, -2.15], rot: [Math.PI / 2, 0, Math.PI / 2], groupId: 'main_rotor', explode: [0, 3.4, -1.5] },
      { id: 'h_peg_r1', partType: 'connector_peg', step: 6, pos: [1.15, 0.96, 0], rot: [Math.PI / 2, 0, 0], groupId: 'main_rotor', explode: [1.1, 3.7, 0] },
      { id: 'h_peg_r2', partType: 'connector_peg', step: 6, pos: [-1.15, 0.96, 0], rot: [Math.PI / 2, 0, 0], groupId: 'main_rotor', explode: [-1.1, 3.7, 0] },
      { id: 'h_peg_r3', partType: 'connector_peg', step: 6, pos: [3.0, 0.96, 0], rot: [Math.PI / 2, 0, 0], groupId: 'main_rotor', explode: [2.2, 3.7, 0] },
      { id: 'h_peg_r4', partType: 'connector_peg', step: 6, pos: [-3.0, 0.96, 0], rot: [Math.PI / 2, 0, 0], groupId: 'main_rotor', explode: [-2.2, 3.7, 0] },
      { id: 'h_peg_r5', partType: 'connector_peg', step: 6, pos: [0, 1.32, 1.15], rot: [Math.PI / 2, 0, 0], groupId: 'main_rotor', explode: [0, 4.1, 1.1] },
      { id: 'h_peg_r6', partType: 'connector_peg', step: 6, pos: [0, 1.32, -1.15], rot: [Math.PI / 2, 0, 0], groupId: 'main_rotor', explode: [0, 4.1, -1.1] },
      { id: 'h_peg_r7', partType: 'connector_peg', step: 6, pos: [0, 1.32, 3.0], rot: [Math.PI / 2, 0, 0], groupId: 'main_rotor', explode: [0, 4.1, 2.2] },
      { id: 'h_peg_r8', partType: 'connector_peg', step: 6, pos: [0, 1.32, -3.0], rot: [Math.PI / 2, 0, 0], groupId: 'main_rotor', explode: [0, 4.1, -2.2] },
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
    extraFasteners: { ring_pink: 2 },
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
        instruction: '把雙孔厚木塊平鎖在白色 4×4 底板中央，用兩支灰色長螺絲與後方黑色六角螺母確實鎖緊。',
      },
      {
        step: 2,
        title: '豎立兩根綠色七孔立柱',
        instruction: '在厚木塊左右兩側以黑色卡榫銷垂直鎖上兩根綠色七孔長條，向上插入馬達兩端雙層夾縫作為門型支架。',
      },
      {
        step: 3,
        title: '架設頂部馬達與曲柄轉盤',
        instruction: '把馬達主機套在兩根綠條上段，插入 4 根黑色貫穿卡榫銷鎖死，再裝上藍色傳動軸、輪轂與白色曲柄輪框。',
      },
      {
        step: 4,
        title: '裝上左右擺動木條翅膀',
        instruction: '在綠色立柱中段用黑色短螺絲與後方六角螺母鎖上五孔與三孔木條雙翼，保留微鬆隙以便自由上下擺動。',
      },
      {
        step: 5,
        title: '連接黃色連桿與彩帽配重',
        instruction: '用兩條黃色五孔薄連桿與黑色卡榫銜接曲柄輪框與雙翼，尾端扣上粉紅與綠色透明圓帽，啟動馬達即可拍翅！',
        tip: '連桿孔位千萬不要鎖死，要能順暢旋轉喔！',
      },
    ],
    parts: [
      // Step 1: Base plate + 2-hole block + iconic twin vertical grey bolts & hex nut collars
      { id: 'f_base', partType: 'base_plate', step: 1, pos: [-0.35, 0.17, 0], explode: [0, -1.2, 0] },
      { id: 'f_blk', partType: 'wood_block_2', step: 1, pos: [-0.35, 0.83, 0], explode: [0, -0.5, 0] },
      { id: 'f_bolt1', partType: 'bolt_grey', step: 1, pos: [-0.85, 0.98, 0], rot: [-Math.PI / 2, 0, 0], scale: [1, 1, 0.72], explode: [-0.5, -0.5, 1.5] },
      { id: 'f_bolt2', partType: 'bolt_grey', step: 1, pos: [0.15, 0.98, 0], rot: [-Math.PI / 2, 0, 0], scale: [1, 1, 0.72], explode: [0.5, -0.5, 1.5] },
      { id: 'f_nut1', partType: 'hex_nut', step: 1, pos: [-0.85, 1.38, 0], rot: [Math.PI / 2, 0, 0], explode: [-0.5, 0.2, 1.5] },
      { id: 'f_nut2', partType: 'hex_nut', step: 1, pos: [0.15, 1.38, 0], rot: [Math.PI / 2, 0, 0], explode: [0.5, 0.2, 1.5] },

      // Step 2: Twin green pillars + side locking pegs into base block
      { id: 'f_p_l', partType: 'green_strip_7', step: 2, pos: [-1.70, 3.70, 0], rot: [0, 0, Math.PI / 2], explode: [-1.5, 0, 0] },
      { id: 'f_p_r', partType: 'green_strip_7', step: 2, pos: [1.00, 3.70, 0], rot: [0, 0, Math.PI / 2], explode: [1.5, 0, 0] },
      { id: 'f_peg_b1', partType: 'connector_peg', step: 2, pos: [-1.70, 0.83, 0], rot: [0, Math.PI / 2, 0], explode: [-2.2, -0.3, 0] },
      { id: 'f_peg_b2', partType: 'connector_peg', step: 2, pos: [1.00, 0.83, 0], rot: [0, Math.PI / 2, 0], explode: [2.2, -0.3, 0] },

      // Step 3: Motor + 4 visible through-pegs locking the green pillars inside motor's twin forks + Crank wheel
      { id: 'f_motor', partType: 'motor_unit', step: 3, pos: [-0.35, 4.55, 0], explode: [0, 1.5, -1.0] },
      { id: 'f_peg_m1', partType: 'connector_peg', step: 3, pos: [-1.68, 4.05, 0], scale: [1, 1, 1.92], explode: [-1.8, 1.2, 1.6] },
      { id: 'f_peg_m2', partType: 'connector_peg', step: 3, pos: [-1.68, 5.05, 0], scale: [1, 1, 1.92], explode: [-1.8, 1.8, 1.6] },
      { id: 'f_peg_m3', partType: 'connector_peg', step: 3, pos: [0.98, 4.05, 0], scale: [1, 1, 1.92], explode: [1.8, 1.2, 1.6] },
      { id: 'f_peg_m4', partType: 'connector_peg', step: 3, pos: [0.98, 5.05, 0], scale: [1, 1, 1.92], explode: [1.8, 1.8, 1.6] },
      { id: 'f_axle', partType: 'drive_axle', step: 3, pos: [0, 0, -0.4], groupId: 'crank_wheel', explode: [0, 0, 1.2] },
      { id: 'f_hub', partType: 'motor_hub', step: 3, pos: [0, 0, 0.0], groupId: 'crank_wheel', explode: [0, 0, 1.7] },
      { id: 'f_wheel', partType: 'wheel_rim', step: 3, pos: [0, 0, 0.42], groupId: 'crank_wheel', explode: [0, 0, 2.2] },
      { id: 'f_crank_pin', partType: 'yellow_t_pin', step: 3, pos: [0, 0.56, 0.72], groupId: 'crank_wheel', explode: [0, 0.5, 2.6] },

      // Step 4: Left & right flapping wooden wings + pivot short bolts, rear hex nuts & wing join pegs
      { id: 'f_wing_l', partType: 'wood_strip_5', step: 4, pos: [-1.70, 0, 0], rot: [0, 0, 0.12], groupId: 'left_wing', explode: [-2.0, 0, 1.0] },
      { id: 'f_wing_l2', partType: 'wood_strip_3', step: 4, pos: [-1.55, 0.42, 0.46], rot: [0, 0, 0.22], groupId: 'left_wing', explode: [-2.2, 0.6, 1.4] },
      { id: 'f_wing_r', partType: 'wood_strip_5', step: 4, pos: [1.70, 0, 0], rot: [0, 0, -0.12], groupId: 'right_wing', explode: [2.0, 0, 1.0] },
      { id: 'f_wing_r2', partType: 'wood_strip_3', step: 4, pos: [1.55, 0.42, 0.46], rot: [0, 0, -0.22], groupId: 'right_wing', explode: [2.2, 0.6, 1.4] },
      { id: 'f_bsh_l', partType: 'bolt_short', step: 4, pos: [-1.70, 2.80, 1.15], scale: [1, 1, 1.5], explode: [-2.0, 0, 2.0] },
      { id: 'f_bsh_r', partType: 'bolt_short', step: 4, pos: [1.00, 2.80, 1.15], scale: [1, 1, 1.5], explode: [2.0, 0, 2.0] },
      { id: 'f_nut_l', partType: 'hex_nut', step: 4, pos: [-1.70, 2.80, -0.32], explode: [-2.0, 0, -1.2] },
      { id: 'f_nut_r', partType: 'hex_nut', step: 4, pos: [1.00, 2.80, -0.32], explode: [2.0, 0, -1.2] },
      { id: 'f_peg_wl', partType: 'connector_peg', step: 4, pos: [-1.60, 0.22, 0.24], groupId: 'left_wing', explode: [-2.2, 0.4, 2.0] },
      { id: 'f_peg_wr', partType: 'connector_peg', step: 4, pos: [1.60, 0.22, 0.24], groupId: 'right_wing', explode: [2.2, 0.4, 2.0] },

      // Step 5: Yellow linkage rods + connecting snap-pegs + flush translucent caps
      { id: 'f_rod_l', partType: 'yellow_strip_5', step: 5, pos: [-0.20, 0, 0], rot: [0, 0, 0.42], groupId: 'left_rod', explode: [-1.0, 1.2, 1.8] },
      { id: 'f_rod_r', partType: 'yellow_strip_5', step: 5, pos: [0.20, 0, 0], rot: [0, 0, -0.42], groupId: 'right_rod', explode: [1.0, 1.2, 2.2] },
      { id: 'f_peg_rl1', partType: 'connector_peg', step: 5, pos: [1.22, 0.62, -0.18], groupId: 'left_rod', explode: [-0.2, 1.4, 2.5] },
      { id: 'f_peg_rl2', partType: 'connector_peg', step: 5, pos: [-1.60, -0.62, -0.22], groupId: 'left_rod', explode: [-2.2, 1.0, 2.5] },
      { id: 'f_peg_rr1', partType: 'connector_peg', step: 5, pos: [-1.22, 0.62, -0.34], groupId: 'right_rod', explode: [0.2, 1.4, 2.8] },
      { id: 'f_peg_rr2', partType: 'connector_peg', step: 5, pos: [1.60, -0.62, -0.34], groupId: 'right_rod', explode: [2.2, 1.0, 2.8] },
      { id: 'f_cap_l1', partType: 'pink_cap', step: 5, pos: [-3.60, -0.26, 0.45], groupId: 'left_wing', explode: [-2.6, 0.4, 1.8] },
      { id: 'f_cap_l2', partType: 'green_cap', step: 5, pos: [-3.18, 0.78, 0.46], rot: [0, -Math.PI / 2, 0], groupId: 'left_wing', explode: [-2.4, 0.8, 1.8] },
      { id: 'f_cap_r1', partType: 'pink_cap', step: 5, pos: [3.60, -0.26, 0.45], groupId: 'right_wing', explode: [2.6, 0.4, 1.8] },
      { id: 'f_cap_r2', partType: 'green_cap', step: 5, pos: [3.18, 0.78, 0.46], rot: [0, Math.PI / 2, 0], groupId: 'right_wing', explode: [2.4, 0.8, 1.8] },
    ],
  },
];
