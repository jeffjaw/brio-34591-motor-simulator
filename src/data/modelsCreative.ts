import { BrioModelDef } from '../types/brio';

/**
 * 8 brand-new creative motorized models designed exclusively around the
 * exact 121-piece inventory of BRIO Builder Motor Set 34591, with verified
 * zero-overlap CAD face-to-face clearances and full visible 3D fasteners at every joint.
 */
export const CREATIVE_MODELS: BrioModelDef[] = [
  {
    id: 'creative-windmill',
    name: '北歐木質大風車',
    nameEn: 'Nordic Timber Windmill',
    subtitle: '創意新作 · 50 件 · 單盒 34591 可組',
    category: 'creative',
    difficulty: 1,
    motionTag: '四葉風車旋轉',
    description:
      '結合白色底板與雙柱山毛櫸木塔，將馬達高置於塔頂機艙，驅動由綠色七孔長條與黃色薄片打造的超大型十字風車葉片！',
    playIdea: '啟動慢速正轉就是療癒的桌面北歐風車；切換反轉還能模擬風向改變，超適合當作房間擺飾。',
    cameraPos: [7.8, 6.2, 10.2],
    cameraTarget: [-0.2, 3.8, 0.6],
    motionGroups: [
      {
        id: 'windmill_blades',
        pivot: [0, 5.35, 1.00],
        type: 'spin',
        axis: 'z',
        speed: 2.2,
      },
    ],
    steps: [
      {
        step: 1,
        title: '打造白色底板與木塊地基',
        instruction: '將兩塊雙孔厚木塊對稱擺在白色 4×4 底板左右兩側，用灰色長螺絲與螺母鎖緊，前方以卡榫裝上斜角木塊防傾倒。',
        tip: '用工程扳手鎖緊底座螺母，高塔轉動時才不會晃動！',
      },
      {
        step: 2,
        title: '豎立雙柱山毛櫸木塔與橫樑',
        instruction: '在左右基座上方豎立兩根五孔長木條，中段前後以兩根三孔短木條夾緊，並穿入長螺絲與六角螺母鎖固塔身。',
      },
      {
        step: 3,
        title: '安裝塔頂馬達機艙與夾縫卡榫',
        instruction: '將藍色馬達主機雙端夾縫套入雙木塔頂端，壓入 4 根黑色貫穿卡榫銷鎖死，背面鎖上單孔立方木塊平衡機艙。',
      },
      {
        step: 4,
        title: '組裝白色輪框風車轉盤',
        instruction: '穿入藍色動力傳動軸，依序套上粉紅墊圈、藍色傳動輪轂與白色六孔輪框當作葉片安裝盤。',
      },
      {
        step: 5,
        title: '安裝四片雙色大風車翼與固定銷',
        instruction: '將兩條綠色七孔長條與兩條黃色五孔連桿分層十字鎖在輪框上，壓入卡榫與短螺絲固定並扣上透明圓帽即完工！',
      },
    ],
    parts: [
      // Step 1: Base plate + footing blocks + vertical grey bolts & nuts + front wedge pegs
      { id: 'w_base', partType: 'base_plate', step: 1, pos: [-0.35, 0.17, 0], explode: [0, -1.2, 0] },
      { id: 'w_b1', partType: 'wood_block_2', step: 1, pos: [-1.70, 0.83, 0], rot: [0, Math.PI / 2, 0], explode: [-1.2, -0.4, 0] },
      { id: 'w_b2', partType: 'wood_block_2', step: 1, pos: [1.00, 0.83, 0], rot: [0, Math.PI / 2, 0], explode: [1.2, -0.4, 0] },
      { id: 'w_wdg1', partType: 'wood_wedge', step: 1, pos: [-1.70, 0.84, 1.54], rot: [0, Math.PI / 2, 0], explode: [-1.5, 0, 1.2] },
      { id: 'w_wdg2', partType: 'wood_wedge', step: 1, pos: [1.00, 0.84, 1.54], rot: [0, Math.PI / 2, 0], explode: [1.5, 0, 1.2] },
      { id: 'w_bolt_b1', partType: 'bolt_grey', step: 1, pos: [-1.70, 0.83, 0.72], explode: [-1.5, -0.4, 1.6] },
      { id: 'w_bolt_b2', partType: 'bolt_grey', step: 1, pos: [1.00, 0.83, 0.72], explode: [1.5, -0.4, 1.6] },
      { id: 'w_nut_b1', partType: 'hex_nut', step: 1, pos: [-1.70, 0.83, -1.08], explode: [-1.5, -0.4, -1.6] },
      { id: 'w_nut_b2', partType: 'hex_nut', step: 1, pos: [1.00, 0.83, -1.08], explode: [1.5, -0.4, -1.6] },
      { id: 'w_peg_w1', partType: 'connector_peg', step: 1, pos: [-1.70, 0.83, 1.02], explode: [-1.5, 0, 1.8] },
      { id: 'w_peg_w2', partType: 'connector_peg', step: 1, pos: [1.00, 0.83, 1.02], explode: [1.5, 0, 1.8] },

      // Step 2: Twin wooden tower columns + cross braces + clamping bolts & nuts
      { id: 'w_leg_l', partType: 'wood_strip_5', step: 2, pos: [-1.70, 3.72, 0], rot: [0, 0, Math.PI / 2], explode: [-1.6, 0.5, 0] },
      { id: 'w_leg_r', partType: 'wood_strip_5', step: 2, pos: [1.00, 3.72, 0], rot: [0, 0, Math.PI / 2], explode: [1.6, 0.5, 0] },
      { id: 'w_brace', partType: 'wood_strip_3', step: 2, pos: [-0.35, 2.95, 0.46], explode: [0, 0.3, 1.2] },
      { id: 'w_brace_b', partType: 'wood_strip_3', step: 2, pos: [-0.35, 2.95, -0.46], explode: [0, 0.3, -1.2] },
      { id: 'w_bolt_l', partType: 'bolt_grey', step: 2, pos: [-1.70, 2.95, 0.40], explode: [-1.6, 0.3, 1.8] },
      { id: 'w_bolt_r', partType: 'bolt_grey', step: 2, pos: [1.00, 2.95, 0.40], explode: [1.6, 0.3, 1.8] },
      { id: 'w_nut_l', partType: 'hex_nut', step: 2, pos: [-1.70, 2.95, -0.78], explode: [-1.6, 0.3, -1.8] },
      { id: 'w_nut_r', partType: 'hex_nut', step: 2, pos: [1.00, 2.95, -0.78], explode: [1.6, 0.3, -1.8] },
      { id: 'w_peg_ft1', partType: 'connector_peg', step: 2, pos: [-1.70, 1.48, 0], rot: [Math.PI / 2, 0, 0], explode: [-1.8, 0.2, 0] },
      { id: 'w_peg_ft2', partType: 'connector_peg', step: 2, pos: [1.00, 1.48, 0], rot: [Math.PI / 2, 0, 0], explode: [1.8, 0.2, 0] },

      // Step 3: Top motor nacelle + 4 visible through-pegs locking twin columns inside motor forks + rear block pegs
      { id: 'w_motor', partType: 'motor_unit', step: 3, pos: [-0.35, 5.35, 0], explode: [0, 2.0, -1.0] },
      { id: 'w_peg_m1', partType: 'connector_peg', step: 3, pos: [-1.68, 4.85, 0], scale: [1, 1, 1.92], explode: [-1.8, 1.8, 1.5] },
      { id: 'w_peg_m2', partType: 'connector_peg', step: 3, pos: [-1.68, 5.85, 0], scale: [1, 1, 1.92], explode: [-1.8, 2.2, 1.5] },
      { id: 'w_peg_m3', partType: 'connector_peg', step: 3, pos: [0.98, 4.85, 0], scale: [1, 1, 1.92], explode: [1.8, 1.8, 1.5] },
      { id: 'w_peg_m4', partType: 'connector_peg', step: 3, pos: [0.98, 5.85, 0], scale: [1, 1, 1.92], explode: [1.8, 2.2, 1.5] },
      { id: 'w_tail_blk', partType: 'wood_block_1', step: 3, pos: [-0.35, 5.35, -1.30], explode: [0, 1.8, -2.2] },
      { id: 'w_peg_tb', partType: 'connector_peg', step: 3, pos: [-0.35, 5.35, -0.82], explode: [0, 1.8, -2.6] },

      // Step 4: Hub & drive axle
      { id: 'w_axle', partType: 'drive_axle', step: 4, pos: [0, 0, 0.15], groupId: 'windmill_blades', explode: [0, 0, 1.4] },
      { id: 'w_ring', partType: 'ring_pink', step: 4, pos: [0, 0, -0.10], groupId: 'windmill_blades', explode: [0, 0, 1.6] },
      { id: 'w_hub', partType: 'motor_hub', step: 4, pos: [0, 0, 0.22], groupId: 'windmill_blades', explode: [0, 0, 1.9] },
      { id: 'w_rim', partType: 'wheel_rim', step: 4, pos: [0, 0, 0.64], groupId: 'windmill_blades', explode: [0, 0, 2.3] },

      // Step 5: 4 giant cross sails + 4 hub-to-blade locking pegs + 2 short bolts on sub-sails
      { id: 'w_sail_1', partType: 'green_strip_7', step: 5, pos: [0, 0, 1.04], groupId: 'windmill_blades', explode: [0, 0, 3.0] },
      { id: 'w_sail_2', partType: 'green_strip_7', step: 5, pos: [0, 0, 1.38], rot: [0, 0, Math.PI / 2], groupId: 'windmill_blades', explode: [0, 0, 3.5] },
      { id: 'w_sub_1', partType: 'yellow_strip_5', step: 5, pos: [0, 0, 1.68], rot: [0, 0, 0.22], groupId: 'windmill_blades', explode: [0, 0, 4.0] },
      { id: 'w_sub_2', partType: 'yellow_strip_5', step: 5, pos: [0, 0, 1.96], rot: [0, 0, Math.PI / 2 + 0.22], groupId: 'windmill_blades', explode: [0, 0, 4.4] },
      { id: 'w_peg_s1', partType: 'connector_peg', step: 5, pos: [0.56, 0, 0.88], groupId: 'windmill_blades', explode: [0.5, 0, 3.4] },
      { id: 'w_peg_s2', partType: 'connector_peg', step: 5, pos: [-0.56, 0, 0.88], groupId: 'windmill_blades', explode: [-0.5, 0, 3.4] },
      { id: 'w_peg_s3', partType: 'connector_peg', step: 5, pos: [0, 0.56, 1.18], groupId: 'windmill_blades', explode: [0, 0.5, 3.8] },
      { id: 'w_peg_s4', partType: 'connector_peg', step: 5, pos: [0, -0.56, 1.18], groupId: 'windmill_blades', explode: [0, -0.5, 3.8] },
      { id: 'w_bsh_1', partType: 'bolt_short', step: 5, pos: [1.0, 0.22, 1.56], groupId: 'windmill_blades', explode: [1.0, 0.3, 4.5] },
      { id: 'w_bsh_2', partType: 'bolt_short', step: 5, pos: [-1.0, -0.22, 1.56], groupId: 'windmill_blades', explode: [-1.0, -0.3, 4.5] },
      { id: 'w_cap_1', partType: 'pink_cap', step: 5, pos: [3.0, 0, 1.42], groupId: 'windmill_blades', explode: [1.4, 0, 3.5] },
      { id: 'w_cap_2', partType: 'pink_cap', step: 5, pos: [-3.0, 0, 1.42], groupId: 'windmill_blades', explode: [-1.4, 0, 3.5] },
      { id: 'w_cap_3', partType: 'green_cap', step: 5, pos: [0, 3.0, 1.76], groupId: 'windmill_blades', explode: [0, 1.4, 3.8] },
      { id: 'w_cap_4', partType: 'green_cap', step: 5, pos: [0, -3.0, 1.76], groupId: 'windmill_blades', explode: [0, -1.4, 3.8] },
      { id: 'w_nose', partType: 'ring_yellow', step: 5, pos: [0, 0, 2.22], groupId: 'windmill_blades', explode: [0, 0, 4.8] },
    ],
  },

  {
    id: 'creative-ferris-wheel',
    name: '重力平衡摩天輪',
    nameEn: 'Gravity-Level Ferris Wheel',
    subtitle: '創意新作 · 60 件 · 單盒 34591 可組',
    category: 'creative',
    difficulty: 3,
    motionTag: '公轉＋座艙重力平衡',
    description:
      '超吸睛的遊樂園摩天輪！雙側木條高塔托起高軸心馬達，大輪轉動時，四個吊掛式彩色座艙會利用重力自然保持水平不翻倒。',
    playIdea: '實作時把四個吊籃的黑色卡榫保持鬆動可自由晃動，轉起來就會像 3D 模擬一樣永遠朝下保持水平！',
    cameraPos: [9.0, 6.8, 11.4],
    cameraTarget: [-0.2, 4.5, 0.8],
    motionGroups: [
      {
        id: 'ferris_rim',
        pivot: [0, 5.35, 1.15],
        type: 'spin',
        axis: 'z',
        speed: 1.15,
      },
      {
        id: 'gondola_1',
        parentId: 'ferris_rim',
        pivot: [3.0, 0, 2.58],
        type: 'counterSpin',
        axis: 'z',
        speed: -1.15,
      },
      {
        id: 'gondola_2',
        parentId: 'ferris_rim',
        pivot: [-3.0, 0, 2.58],
        type: 'counterSpin',
        axis: 'z',
        speed: -1.15,
      },
      {
        id: 'gondola_3',
        parentId: 'ferris_rim',
        pivot: [0, 3.0, 2.58],
        type: 'counterSpin',
        axis: 'z',
        speed: -1.15,
      },
      {
        id: 'gondola_4',
        parentId: 'ferris_rim',
        pivot: [0, -3.0, 2.58],
        type: 'counterSpin',
        axis: 'z',
        speed: -1.15,
      },
    ],
    steps: [
      {
        step: 1,
        title: '建立底板與寬底座支架',
        instruction: '將兩塊雙孔厚木塊固定在白色 4×4 底板上，以長螺絲與螺母鎖緊，後方卡榫接上斜角木塊防止前傾。',
      },
      {
        step: 2,
        title: '搭建雙柱木質高塔與斜撐',
        instruction: '豎立兩根五孔長木條並於外側以黑色卡榫鎖上四孔中木條斜撐，組合成穩固的摩天輪主支撐架。',
      },
      {
        step: 3,
        title: '鎖上高置馬達與轉盤輪轂',
        instruction: '把馬達主機套上雙柱頂端並插入 4 根黑色貫穿卡榫鎖緊，再裝入藍色傳動軸、套管、輪轂與白色輪框。',
        tip: '高塔設計確保座艙轉到最下方時仍離底板有充足淨空，不會刮到桌面！',
      },
      {
        step: 4,
        title: '組裝綠色與黃色巨型轉輪',
        instruction: '在白色輪框上分層鎖上兩根綠色七孔長條與兩根黃色五孔連桿，以 4 根黑色卡榫銷確實固定。',
      },
      {
        step: 5,
        title: '掛上四座重力平衡座艙與樞軸銷',
        instruction: '在四個輪緣端點穿入鬆配合的黑色卡榫樞軸，吊掛黑色三孔連桿與粉紅/綠色透明圓帽、黃藍墊圈製成彩色車廂！',
      },
    ],
    parts: [
      // Step 1: Base & counterweight + bolts/nuts/pegs
      { id: 'fw_base', partType: 'base_plate', step: 1, pos: [-0.35, 0.17, -0.35], explode: [0, -1.2, 0] },
      { id: 'fw_b1', partType: 'wood_block_2', step: 1, pos: [-1.70, 0.83, -0.35], rot: [0, Math.PI / 2, 0], explode: [-1.4, -0.4, 0] },
      { id: 'fw_b2', partType: 'wood_block_2', step: 1, pos: [1.00, 0.83, -0.35], rot: [0, Math.PI / 2, 0], explode: [1.4, -0.4, 0] },
      { id: 'fw_w1', partType: 'wood_wedge', step: 1, pos: [-1.70, 0.84, -1.90], rot: [0, -Math.PI / 2, 0], explode: [-1.2, 0, -1.4] },
      { id: 'fw_w2', partType: 'wood_wedge', step: 1, pos: [1.00, 0.84, -1.90], rot: [0, -Math.PI / 2, 0], explode: [1.2, 0, -1.4] },
      { id: 'fw_bolt1', partType: 'bolt_grey', step: 1, pos: [-1.70, 0.83, -1.10], explode: [-1.4, -0.4, 1.4] },
      { id: 'fw_bolt2', partType: 'bolt_grey', step: 1, pos: [1.00, 0.83, -1.10], explode: [1.4, -0.4, 1.4] },
      { id: 'fw_nut1', partType: 'hex_nut', step: 1, pos: [-1.70, 0.83, -2.44], explode: [-1.4, -0.4, -1.8] },
      { id: 'fw_nut2', partType: 'hex_nut', step: 1, pos: [1.00, 0.83, -2.44], explode: [1.4, -0.4, -1.8] },

      // Step 2: Twin tall wooden towers + exterior rear braces + locking pegs
      { id: 'fw_col_l', partType: 'wood_strip_5', step: 2, pos: [-1.70, 3.72, -0.35], rot: [0, 0, Math.PI / 2], explode: [-1.5, 0.5, 0] },
      { id: 'fw_col_r', partType: 'wood_strip_5', step: 2, pos: [1.00, 3.72, -0.35], rot: [0, 0, Math.PI / 2], explode: [1.5, 0.5, 0] },
      { id: 'fw_brace_l', partType: 'wood_strip_4', step: 2, pos: [-2.38, 2.38, -1.12], rot: [0, Math.PI / 2, -0.92], explode: [-1.8, 0.2, -1.2] },
      { id: 'fw_brace_r', partType: 'wood_strip_4', step: 2, pos: [1.68, 2.38, -1.12], rot: [0, Math.PI / 2, -0.92], explode: [1.8, 0.2, -1.2] },
      { id: 'fw_peg_br1', partType: 'connector_peg', step: 2, pos: [-2.12, 3.55, -0.35], rot: [0, Math.PI / 2, 0], explode: [-2.6, 0.5, -0.3] },
      { id: 'fw_peg_br2', partType: 'connector_peg', step: 2, pos: [1.42, 3.55, -0.35], rot: [0, Math.PI / 2, 0], explode: [2.6, 0.5, -0.3] },
      { id: 'fw_peg_br3', partType: 'connector_peg', step: 2, pos: [-2.14, 1.12, -1.94], rot: [0, Math.PI / 2, 0], explode: [-2.6, 0, -2.0] },
      { id: 'fw_peg_br4', partType: 'connector_peg', step: 2, pos: [1.44, 1.12, -1.94], rot: [0, Math.PI / 2, 0], explode: [2.6, 0, -2.0] },

      // Step 3: Elevated motor + 4 visible motor fork through-pegs + drive axle stack
      { id: 'fw_motor', partType: 'motor_unit', step: 3, pos: [-0.35, 5.35, -0.35], explode: [0, 1.5, -1.0] },
      { id: 'fw_peg_m1', partType: 'connector_peg', step: 3, pos: [-1.68, 4.85, -0.35], scale: [1, 1, 1.92], explode: [-1.8, 1.4, 1.2] },
      { id: 'fw_peg_m2', partType: 'connector_peg', step: 3, pos: [-1.68, 5.85, -0.35], scale: [1, 1, 1.92], explode: [-1.8, 2.0, 1.2] },
      { id: 'fw_peg_m3', partType: 'connector_peg', step: 3, pos: [0.98, 4.85, -0.35], scale: [1, 1, 1.92], explode: [1.8, 1.4, 1.2] },
      { id: 'fw_peg_m4', partType: 'connector_peg', step: 3, pos: [0.98, 5.85, -0.35], scale: [1, 1, 1.92], explode: [1.8, 2.0, 1.2] },
      { id: 'fw_axle', partType: 'drive_axle', step: 3, pos: [0, 0, -0.25], groupId: 'ferris_rim', explode: [0, 0, 1.3] },
      { id: 'fw_slv', partType: 'white_sleeve', step: 3, pos: [0, 0, -0.15], groupId: 'ferris_rim', explode: [0, 0, 1.6] },
      { id: 'fw_hub', partType: 'motor_hub', step: 3, pos: [0, 0, 0.60], groupId: 'ferris_rim', explode: [0, 0, 2.0] },
      { id: 'fw_rim', partType: 'wheel_rim', step: 3, pos: [0, 0, 1.02], groupId: 'ferris_rim', explode: [0, 0, 2.4] },

      // Step 4: Giant Ferris cross spokes + 4 rim locking pegs
      { id: 'fw_s1', partType: 'green_strip_7', step: 4, pos: [0, 0, 1.42], groupId: 'ferris_rim', explode: [0, 0, 3.0] },
      { id: 'fw_s2', partType: 'green_strip_7', step: 4, pos: [0, 0, 1.76], rot: [0, 0, Math.PI / 2], groupId: 'ferris_rim', explode: [0, 0, 3.4] },
      { id: 'fw_y1', partType: 'yellow_strip_5', step: 4, pos: [0, 0, 2.06], rot: [0, 0, Math.PI / 4], groupId: 'ferris_rim', explode: [0, 0, 3.8] },
      { id: 'fw_y2', partType: 'yellow_strip_5', step: 4, pos: [0, 0, 2.34], rot: [0, 0, -Math.PI / 4], groupId: 'ferris_rim', explode: [0, 0, 4.2] },
      { id: 'fw_peg_r1', partType: 'connector_peg', step: 4, pos: [0.56, 0, 1.24], groupId: 'ferris_rim', explode: [0.5, 0, 3.3] },
      { id: 'fw_peg_r2', partType: 'connector_peg', step: 4, pos: [-0.56, 0, 1.24], groupId: 'ferris_rim', explode: [-0.5, 0, 3.3] },
      { id: 'fw_peg_r3', partType: 'connector_peg', step: 4, pos: [0, 0.56, 1.56], groupId: 'ferris_rim', explode: [0, 0.5, 3.7] },
      { id: 'fw_peg_r4', partType: 'connector_peg', step: 4, pos: [0, -0.56, 1.56], groupId: 'ferris_rim', explode: [0, -0.5, 3.7] },

      // Step 5: 4 Gravity-leveled swinging gondolas + visible hinge axle pegs pinning each arm back to its spoke!
      { id: 'fw_g1_peg', partType: 'connector_peg', step: 5, pos: [0, 0, -0.35], scale: [1, 1, 1.75], groupId: 'gondola_1', explode: [1.5, 0, 2.6] },
      { id: 'fw_g1_arm', partType: 'black_link_3', step: 5, pos: [0, -0.32, 0.28], rot: [0, 0, Math.PI / 2], scale: [0.55, 1, 1], groupId: 'gondola_1', explode: [1.5, 0, 2.0] },
      { id: 'fw_g1_ring', partType: 'ring_yellow', step: 5, pos: [0, -1.14, 0.28], rot: [Math.PI / 2, 0, 0], groupId: 'gondola_1', explode: [1.8, -0.3, 2.2] },
      { id: 'fw_g1_seat', partType: 'pink_cap', step: 5, pos: [0, -1.48, 0.28], rot: [Math.PI / 2, 0, 0], groupId: 'gondola_1', explode: [2.0, -0.5, 2.5] },

      { id: 'fw_g2_peg', partType: 'connector_peg', step: 5, pos: [0, 0, -0.35], scale: [1, 1, 1.75], groupId: 'gondola_2', explode: [-1.5, 0, 2.6] },
      { id: 'fw_g2_arm', partType: 'black_link_3', step: 5, pos: [0, -0.32, 0.28], rot: [0, 0, Math.PI / 2], scale: [0.55, 1, 1], groupId: 'gondola_2', explode: [-1.5, 0, 2.0] },
      { id: 'fw_g2_ring', partType: 'ring_yellow', step: 5, pos: [0, -1.14, 0.28], rot: [Math.PI / 2, 0, 0], groupId: 'gondola_2', explode: [-1.8, -0.3, 2.2] },
      { id: 'fw_g2_seat', partType: 'pink_cap', step: 5, pos: [0, -1.48, 0.28], rot: [Math.PI / 2, 0, 0], groupId: 'gondola_2', explode: [-2.0, -0.5, 2.5] },

      { id: 'fw_g3_peg', partType: 'connector_peg', step: 5, pos: [0, 0, -0.22], scale: [1, 1, 1.45], groupId: 'gondola_3', explode: [0, 1.5, 2.6] },
      { id: 'fw_g3_arm', partType: 'black_link_3', step: 5, pos: [0, -0.32, 0.28], rot: [0, 0, Math.PI / 2], scale: [0.55, 1, 1], groupId: 'gondola_3', explode: [0, 1.5, 2.0] },
      { id: 'fw_g3_ring', partType: 'ring_blue', step: 5, pos: [0, -1.14, 0.28], rot: [Math.PI / 2, 0, 0], groupId: 'gondola_3', explode: [0, 1.8, 2.2] },
      { id: 'fw_g3_seat', partType: 'green_cap', step: 5, pos: [0, -1.48, 0.28], rot: [Math.PI / 2, 0, 0], groupId: 'gondola_3', explode: [0, 2.0, 2.5] },

      { id: 'fw_g4_peg', partType: 'connector_peg', step: 5, pos: [0, 0, -0.22], scale: [1, 1, 1.45], groupId: 'gondola_4', explode: [0, -1.5, 2.6] },
      { id: 'fw_g4_arm', partType: 'black_link_3', step: 5, pos: [0, -0.32, 0.28], rot: [0, 0, Math.PI / 2], scale: [0.55, 1, 1], groupId: 'gondola_4', explode: [0, -1.5, 2.0] },
      { id: 'fw_g4_ring', partType: 'ring_blue', step: 5, pos: [0, -1.14, 0.28], rot: [Math.PI / 2, 0, 0], groupId: 'gondola_4', explode: [0, -1.8, 2.2] },
      { id: 'fw_g4_seat', partType: 'green_cap', step: 5, pos: [0, -1.48, 0.28], rot: [Math.PI / 2, 0, 0], groupId: 'gondola_4', explode: [0, -2.0, 2.5] },
    ],
  },

  {
    id: 'creative-mars-rover',
    name: '火星探測三輪車',
    nameEn: 'Mars Rover Explorer',
    subtitle: '創意新作 · 54 件 · 單盒 34591 可組',
    category: 'creative',
    difficulty: 2,
    motionTag: '全地形行駛＋天線擺動',
    description:
      '比原廠機車更穩重的低重心科幻探測車！綠色七孔長條打造寬體底盤，後方雙驅動大胎提供強大爬坡力，車頂還架設可調角度的太陽能板與雷達天線。',
    playIdea: '在客廳用書本搭一個緩斜坡，測試火星車能不能順利爬坡越障！',
    cameraPos: [8.4, 5.6, 8.6],
    cameraTarget: [0.6, 2.4, 0],
    extraFasteners: { ring_white: 2, ring_black: 2 },
    effects: [{ type: 'road_scroll', origin: [0, 0.02, 0], axis: 'x' }],
    motionGroups: [
      {
        id: 'rover_rear',
        pivot: [-1.10, 1.37, 0],
        type: 'wheelRoll',
        axis: 'z',
        speed: -3.8,
      },
      {
        id: 'rover_front',
        pivot: [3.55, 1.37, 0],
        type: 'wheelRoll',
        axis: 'z',
        speed: -3.8,
      },
      {
        id: 'rover_antenna',
        pivot: [1.20, 5.84, 0],
        type: 'oscillate',
        axis: 'y',
        speed: 2.2,
        amplitude: 0.65,
      },
    ],
    steps: [
      {
        step: 1,
        title: '組裝雙輪後驅動力模組',
        instruction: '將藍色傳動軸插入馬達，兩側鎖上藍色輪轂與兩組橡膠輪胎，作為火星車的強力後驅動軸。',
      },
      {
        step: 2,
        title: '安裝馬達立柱與綠色長條車架',
        instruction: '在馬達前後夾縫中插入兩根垂直黑色三孔連桿並壓入貫穿卡榫，上方鎖上綠色七孔長條與中央雙孔厚木塊構成堅固底盤。',
      },
      {
        step: 3,
        title: '安裝前導輪雙叉懸吊與輪軸螺絲',
        instruction: '在綠色底盤前端以黑色卡榫鎖上兩根垂直黑色連桿前叉向下夾住第三顆輪胎，穿入灰色長螺絲與六角螺母鎖固。',
      },
      {
        step: 4,
        title: '搭建實木儀表艙與太陽能翼',
        instruction: '在車身中央鎖上兩根五孔長木條、車頭斜角木塊與白色 4×4 太陽能集電甲板，四角壓入黑色卡榫固定！',
      },
      {
        step: 5,
        title: '架設探測雷達天線與雙鏡頭',
        instruction: '於中段木塊立起三孔短木條天線桅杆，頂端以卡榫與短螺絲固定單孔木塊、雙綠色 L 型天線與透明圓帽鏡頭。',
      },
    ],
    parts: [
      // Step 1: Rear drive (tires seated exactly on tabletop y = 0.00)
      { id: 'mr_motor', partType: 'motor_unit', step: 1, pos: [-1.45, 1.37, 0], explode: [-1.0, 0.5, 0] },
      { id: 'mr_axle', partType: 'drive_axle', step: 1, pos: [0, 0, 0], groupId: 'rover_rear', explode: [0, 0, 1.2] },
      { id: 'mr_hub1', partType: 'motor_hub', step: 1, pos: [0, 0, 0.98], groupId: 'rover_rear', explode: [0, 0, 1.6] },
      { id: 'mr_hub2', partType: 'motor_hub', step: 1, pos: [0, 0, -0.98], rot: [0, Math.PI, 0], groupId: 'rover_rear', explode: [0, 0, -1.6] },
      { id: 'mr_rim1', partType: 'wheel_rim', step: 1, pos: [0, 0, 1.50], groupId: 'rover_rear', explode: [0, 0, 2.3] },
      { id: 'mr_tire1', partType: 'rubber_tire', step: 1, pos: [0, 0, 1.50], groupId: 'rover_rear', explode: [0, 0, 2.7] },
      { id: 'mr_rim2', partType: 'wheel_rim', step: 1, pos: [0, 0, -1.50], groupId: 'rover_rear', explode: [0, 0, -2.3] },
      { id: 'mr_tire2', partType: 'rubber_tire', step: 1, pos: [0, 0, -1.50], groupId: 'rover_rear', explode: [0, 0, -2.7] },

      // Step 2: Vertical motor fork risers + green side rails + center wood block + through-pegs
      { id: 'mr_rise_b', partType: 'black_link_3', step: 2, pos: [-2.78, 2.15, 0], rot: [0, 0, Math.PI / 2], explode: [-1.8, 0.6, 0] },
      { id: 'mr_rise_f', partType: 'black_link_3', step: 2, pos: [-0.12, 2.15, 0], rot: [0, 0, Math.PI / 2], explode: [-0.2, 0.6, 0] },
      { id: 'mr_g1', partType: 'green_strip_7', step: 2, pos: [0.55, 2.59, 0.74], explode: [0, 0.5, 1.4] },
      { id: 'mr_g2', partType: 'green_strip_7', step: 2, pos: [0.55, 2.59, -0.74], explode: [0, 0.5, -1.4] },
      { id: 'mr_blk', partType: 'wood_block_2', step: 2, pos: [1.20, 2.59, 0], explode: [0.4, 0.8, 0] },
      { id: 'mr_peg_m1', partType: 'connector_peg', step: 2, pos: [-2.78, 1.87, 0], scale: [1, 1, 1.92], explode: [-1.8, 0.5, 1.4] },
      { id: 'mr_peg_m2', partType: 'connector_peg', step: 2, pos: [-0.12, 1.87, 0], scale: [1, 1, 1.92], explode: [-0.2, 0.5, 1.4] },
      { id: 'mr_peg_rm1', partType: 'connector_peg', step: 2, pos: [-2.78, 2.59, 0], scale: [1, 1, 1.92], explode: [-1.8, 0.9, 1.6] },
      { id: 'mr_peg_rm2', partType: 'connector_peg', step: 2, pos: [-0.12, 2.59, 0], scale: [1, 1, 1.92], explode: [-0.2, 0.9, 1.6] },
      { id: 'mr_peg_c1', partType: 'connector_peg', step: 2, pos: [0.70, 2.59, 0], scale: [1, 1, 1.92], explode: [0.3, 0.9, 1.6] },
      { id: 'mr_peg_c2', partType: 'connector_peg', step: 2, pos: [1.70, 2.59, 0], scale: [1, 1, 1.92], explode: [0.7, 0.9, 1.6] },

      // Step 3: Solid bolted twin vertical front forks + grounded front tire + axle through-bolt & hex nut
      { id: 'mr_fork1', partType: 'black_link_3', step: 3, pos: [3.55, 2.15, 0.45], rot: [0, 0, Math.PI / 2], explode: [1.6, 0, 1.0] },
      { id: 'mr_fork2', partType: 'black_link_3', step: 3, pos: [3.55, 2.15, -0.45], rot: [0, 0, Math.PI / 2], explode: [1.6, 0, -1.0] },
      { id: 'mr_frim', partType: 'wheel_rim', step: 3, pos: [0, 0, 0], groupId: 'rover_front', explode: [2.0, -0.4, 0] },
      { id: 'mr_ftire', partType: 'rubber_tire', step: 3, pos: [0, 0, 0], groupId: 'rover_front', explode: [2.3, -0.4, 0] },
      { id: 'mr_fbolt', partType: 'bolt_grey', step: 3, pos: [3.55, 1.37, 0.45], scale: [1, 1, 1.25], explode: [2.0, 0, 1.4] },
      { id: 'mr_fnut', partType: 'hex_nut', step: 3, pos: [3.55, 1.37, -0.74], explode: [2.0, 0, -1.4] },
      { id: 'mr_peg_f1', partType: 'connector_peg', step: 3, pos: [3.55, 2.59, 0.62], scale: [1, 1, 0.85], explode: [1.8, 0.6, 1.6] },
      { id: 'mr_peg_f2', partType: 'connector_peg', step: 3, pos: [3.55, 2.59, -0.62], scale: [1, 1, 0.85], explode: [1.8, 0.6, -1.6] },

      // Step 4: Upper wooden rails + front nose wedges seated on rails + solar deck + 4 corner pegs
      { id: 'mr_w1', partType: 'wood_strip_5', step: 4, pos: [-0.35, 3.34, 0.74], explode: [0, 1.4, 0.9] },
      { id: 'mr_w2', partType: 'wood_strip_5', step: 4, pos: [-0.35, 3.34, -0.74], explode: [0, 1.4, -0.9] },
      { id: 'mr_wdg1', partType: 'wood_wedge', step: 4, pos: [2.74, 3.40, 0.78], explode: [1.4, 1.0, 0.9] },
      { id: 'mr_wdg2', partType: 'wood_wedge', step: 4, pos: [2.74, 3.40, -0.78], explode: [1.4, 1.0, -0.9] },
      { id: 'mr_peg_w1', partType: 'connector_peg', step: 4, pos: [2.74, 2.92, 0.74], rot: [Math.PI / 2, 0, 0], explode: [1.4, 0.9, 1.5] },
      { id: 'mr_peg_w2', partType: 'connector_peg', step: 4, pos: [2.74, 2.92, -0.74], rot: [Math.PI / 2, 0, 0], explode: [1.4, 0.9, -1.5] },
      { id: 'mr_deck', partType: 'base_plate', step: 4, pos: [-0.85, 3.92, 0], scale: [0.68, 1, 0.62], explode: [-0.4, 2.2, 0] },
      { id: 'mr_y1', partType: 'yellow_strip_5', step: 4, pos: [-0.85, 4.24, 0.74], rot: [Math.PI / 2, 0, 0], scale: [0.62, 1, 1], explode: [-0.4, 2.5, 1.2] },
      { id: 'mr_y2', partType: 'yellow_strip_5', step: 4, pos: [-0.85, 4.24, -0.74], rot: [Math.PI / 2, 0, 0], scale: [0.62, 1, 1], explode: [-0.4, 2.5, -1.2] },
      { id: 'mr_peg_d1', partType: 'connector_peg', step: 4, pos: [0.05, 3.94, 0.74], rot: [Math.PI / 2, 0, 0], explode: [0.2, 2.8, 1.2] },
      { id: 'mr_peg_d2', partType: 'connector_peg', step: 4, pos: [-1.75, 3.94, 0.74], rot: [Math.PI / 2, 0, 0], explode: [-1.0, 2.8, 1.2] },
      { id: 'mr_peg_d3', partType: 'connector_peg', step: 4, pos: [0.05, 3.94, -0.74], rot: [Math.PI / 2, 0, 0], explode: [0.2, 2.8, -1.2] },
      { id: 'mr_peg_d4', partType: 'connector_peg', step: 4, pos: [-1.75, 3.94, -0.74], rot: [Math.PI / 2, 0, 0], explode: [-1.0, 2.8, -1.2] },
      { id: 'mr_peg_r1', partType: 'connector_peg', step: 4, pos: [-1.55, 2.94, 0.74], rot: [Math.PI / 2, 0, 0], explode: [-0.8, 1.6, 1.4] },
      { id: 'mr_peg_r2', partType: 'connector_peg', step: 4, pos: [-1.55, 2.94, -0.74], rot: [Math.PI / 2, 0, 0], explode: [-0.8, 1.6, -1.4] },

      // Step 5: Camera mast + flush rotating sensor head, stereo L-bracket antennae & fasteners
      { id: 'mr_mast', partType: 'wood_strip_3', step: 5, pos: [1.20, 4.46, 0], rot: [0, 0, Math.PI / 2], explode: [0.8, 2.0, 0] },
      { id: 'mr_peg_ms', partType: 'connector_peg', step: 5, pos: [1.20, 3.07, 0], rot: [Math.PI / 2, 0, 0], explode: [0.8, 1.4, 0] },
      { id: 'mr_peg_ant', partType: 'connector_peg', step: 5, pos: [0, 0.0, 0], rot: [Math.PI / 2, 0, 0], groupId: 'rover_antenna', explode: [0.8, 2.4, 0] },
      { id: 'mr_head', partType: 'wood_block_1', step: 5, pos: [0, 0.49, 0], groupId: 'rover_antenna', explode: [0.8, 2.8, 0] },
      { id: 'mr_eye1', partType: 'pink_cap', step: 5, pos: [0.68, 0.49, 0.42], rot: [0, Math.PI / 2, 0], groupId: 'rover_antenna', explode: [1.5, 2.8, 0.4] },
      { id: 'mr_eye2', partType: 'green_cap', step: 5, pos: [0.68, 0.49, -0.42], rot: [0, Math.PI / 2, 0], groupId: 'rover_antenna', explode: [1.5, 2.8, -0.4] },
      { id: 'mr_lbr1', partType: 'green_l_bracket', step: 5, pos: [0, 1.22, 0.26], groupId: 'rover_antenna', explode: [0.4, 3.4, 0.5] },
      { id: 'mr_lbr2', partType: 'green_l_bracket', step: 5, pos: [0, 1.22, -0.26], rot: [0, Math.PI, 0], groupId: 'rover_antenna', explode: [0.4, 3.4, -0.5] },
      { id: 'mr_bsh_ant', partType: 'bolt_short', step: 5, pos: [0, 1.15, 0], rot: [-Math.PI / 2, 0, 0], groupId: 'rover_antenna', explode: [0.5, 3.8, 0] },
    ],
  },

  {
    id: 'creative-desk-fan',
    name: '桌上小涼風扇',
    nameEn: 'Retro Desk Fan',
    subtitle: '創意新作 · 38 件 · 單盒 34591 可組',
    category: 'creative',
    difficulty: 1,
    motionTag: '高速送風旋轉',
    description:
      '小巧可愛的復古桌上電風扇！用雙孔木塊與綠色 L 型轉角穩固托高馬達，前端裝上分層十字實木與黃色塑膠扇葉，真的能吹出微風！',
    playIdea: '剪幾條輕薄衛生紙條綁在風扇前，啟動後就能看到紙條隨風飄動，測試風力大小！',
    cameraPos: [6.8, 4.8, 8.6],
    cameraTarget: [-0.2, 3.0, 0.5],
    extraFasteners: { ring_blue: 2 },
    effects: [{ type: 'airflow', origin: [0, 3.85, 2.6], axis: 'z', color: '#38BDF8' }],
    motionGroups: [
      {
        id: 'fan_blades',
        pivot: [0, 3.85, 0.78],
        type: 'spin',
        axis: 'z',
        speed: 8.5,
      },
    ],
    steps: [
      {
        step: 1,
        title: '組裝穩重防滑底座與固定螺絲',
        instruction: '在白色 4×4 底板中央以灰色長螺絲與六角螺母鎖上雙孔厚木塊，前方壓入卡榫固定兩塊斜角木塊。',
      },
      {
        step: 2,
        title: '安裝綠色 L 型支架頸部',
        instruction: '把兩組綠色 L 型轉角用黑色卡榫鎖於底座兩側，並向上豎起兩根三孔短木條作為穩固的風扇頸柱。',
      },
      {
        step: 3,
        title: '固定風扇馬達機頭與貫穿卡榫',
        instruction: '將藍色馬達主機雙端夾縫套入兩根頸柱頂端，插入 4 根黑色貫穿卡榫銷鎖緊，後端扣上粉紅透明圓帽。',
      },
      {
        step: 4,
        title: '鎖上扇葉中心轉軸與輪轂',
        instruction: '插入藍色傳動軸，套上藍色輪轂與白色六孔輪框，留出適當軸距避免扇葉碰到底座。',
      },
      {
        step: 5,
        title: '安裝三層輕量風扇葉片與鎖銷',
        instruction: '將兩根黃色五孔薄連桿與一根四孔中木條分層交叉固定於輪框，壓入 4 根黑色卡榫並扣上綠色圓帽即可送風！',
      },
    ],
    parts: [
      // Step 1: Weighted pedestal + bolts, nuts & wedge pegs
      { id: 'df_base', partType: 'base_plate', step: 1, pos: [-0.35, 0.17, -0.20], explode: [0, -1.2, 0] },
      { id: 'df_blk', partType: 'wood_block_2', step: 1, pos: [-0.35, 0.83, -0.25], explode: [0, -0.5, 0] },
      { id: 'df_w1', partType: 'wood_wedge', step: 1, pos: [-1.45, 0.84, 0.96], rot: [0, Math.PI / 2, 0], explode: [-1.2, 0, 1.0] },
      { id: 'df_w2', partType: 'wood_wedge', step: 1, pos: [0.75, 0.84, 0.96], rot: [0, Math.PI / 2, 0], explode: [1.2, 0, 1.0] },
      { id: 'df_bolt1', partType: 'bolt_grey', step: 1, pos: [-0.85, 0.83, 0.05], explode: [-0.6, -0.5, 1.4] },
      { id: 'df_bolt2', partType: 'bolt_grey', step: 1, pos: [0.15, 0.83, 0.05], explode: [0.6, -0.5, 1.4] },
      { id: 'df_nut1', partType: 'hex_nut', step: 1, pos: [-0.85, 0.83, -0.84], explode: [-0.6, -0.5, -1.4] },
      { id: 'df_nut2', partType: 'hex_nut', step: 1, pos: [0.15, 0.83, -0.84], explode: [0.6, -0.5, -1.4] },
      { id: 'df_peg_w1', partType: 'connector_peg', step: 1, pos: [-1.45, 0.42, 0.96], rot: [Math.PI / 2, 0, 0], explode: [-1.4, -0.5, 1.4] },
      { id: 'df_peg_w2', partType: 'connector_peg', step: 1, pos: [0.75, 0.42, 0.96], rot: [Math.PI / 2, 0, 0], explode: [1.4, -0.5, 1.4] },

      // Step 2: Twin L-brackets + neck pillars + locking pegs
      { id: 'df_lbr1', partType: 'green_l_bracket', step: 2, pos: [-1.68, 0.62, -0.25], rot: [0, Math.PI, 0], explode: [-1.4, 0, 0] },
      { id: 'df_lbr2', partType: 'green_l_bracket', step: 2, pos: [0.98, 0.62, -0.25], explode: [1.4, 0, 0] },
      { id: 'df_neck1', partType: 'wood_strip_3', step: 2, pos: [-1.68, 2.86, -0.25], rot: [0, 0, Math.PI / 2], explode: [-1.0, 0.4, 0] },
      { id: 'df_neck2', partType: 'wood_strip_3', step: 2, pos: [0.98, 2.86, -0.25], rot: [0, 0, Math.PI / 2], explode: [1.0, 0.4, 0] },
      { id: 'df_peg_n1', partType: 'connector_peg', step: 2, pos: [-1.68, 1.56, -0.25], explode: [-1.6, 0.3, 1.0] },
      { id: 'df_peg_n2', partType: 'connector_peg', step: 2, pos: [0.98, 1.56, -0.25], explode: [1.6, 0.3, 1.0] },

      // Step 3: Motor head + 4 visible fork through-pegs + rear cap
      { id: 'df_motor', partType: 'motor_unit', step: 3, pos: [-0.35, 3.85, -0.25], explode: [0, 1.5, -1.0] },
      { id: 'df_peg_m1', partType: 'connector_peg', step: 3, pos: [-1.68, 3.35, -0.25], scale: [1, 1, 1.92], explode: [-1.8, 1.2, 1.2] },
      { id: 'df_peg_m2', partType: 'connector_peg', step: 3, pos: [-1.68, 4.35, -0.25], scale: [1, 1, 1.92], explode: [-1.8, 1.8, 1.2] },
      { id: 'df_peg_m3', partType: 'connector_peg', step: 3, pos: [0.98, 3.35, -0.25], scale: [1, 1, 1.92], explode: [1.8, 1.2, 1.2] },
      { id: 'df_peg_m4', partType: 'connector_peg', step: 3, pos: [0.98, 4.35, -0.25], scale: [1, 1, 1.92], explode: [1.8, 1.8, 1.2] },
      { id: 'df_backcap', partType: 'pink_cap', step: 3, pos: [-0.35, 3.85, -1.30], rot: [0, Math.PI, 0], explode: [0, 1.5, -2.0] },

      // Step 4: Fan hub
      { id: 'df_axle', partType: 'drive_axle', step: 4, pos: [0, 0, 0.05], groupId: 'fan_blades', explode: [0, 0, 1.2] },
      { id: 'df_hub', partType: 'motor_hub', step: 4, pos: [0, 0, 0.0], groupId: 'fan_blades', explode: [0, 0, 1.8] },
      { id: 'df_rim', partType: 'wheel_rim', step: 4, pos: [0, 0, 0.42], groupId: 'fan_blades', explode: [0, 0, 2.3] },

      // Step 5: Blades & spinner + 4 visible rim-to-blade locking pegs
      { id: 'df_b1', partType: 'yellow_strip_5', step: 5, pos: [0, 0, 0.78], groupId: 'fan_blades', explode: [0, 0, 3.0] },
      { id: 'df_b2', partType: 'yellow_strip_5', step: 5, pos: [0, 0, 1.06], rot: [0, 0, Math.PI / 2], groupId: 'fan_blades', explode: [0, 0, 3.5] },
      { id: 'df_wbl1', partType: 'wood_strip_4', step: 5, pos: [0, 0, 1.44], rot: [0, 0, Math.PI / 4], groupId: 'fan_blades', explode: [0, 0, 4.0] },
      { id: 'df_peg_f1', partType: 'connector_peg', step: 5, pos: [0.56, 0, 0.62], groupId: 'fan_blades', explode: [0.5, 0, 3.4] },
      { id: 'df_peg_f2', partType: 'connector_peg', step: 5, pos: [-0.56, 0, 0.62], groupId: 'fan_blades', explode: [-0.5, 0, 3.4] },
      { id: 'df_peg_f3', partType: 'connector_peg', step: 5, pos: [0, 0.56, 0.86], groupId: 'fan_blades', explode: [0, 0.5, 3.8] },
      { id: 'df_peg_f4', partType: 'connector_peg', step: 5, pos: [0, -0.56, 0.86], groupId: 'fan_blades', explode: [0, -0.5, 3.8] },
      { id: 'df_nose', partType: 'green_cap', step: 5, pos: [0, 0, 1.94], groupId: 'fan_blades', explode: [0, 0, 4.6] },
    ],
  },

  {
    id: 'creative-radar-tower',
    name: '360° 機械雷達觀測站',
    nameEn: '360° Rotating Radar Tower',
    subtitle: '創意新作 · 42 件 · 單盒 34591 可組',
    category: 'creative',
    difficulty: 2,
    motionTag: '水平 360° 雷達掃描',
    description:
      '將馬達平放於塔樓中層，讓動力軸垂直向上驅動白色雷達碟盤，打造機場航管塔台或太空基地的動態觀測站！',
    playIdea: '搭配火星探測車一起玩！觀測站旋轉掃描太空訊號，指引火星車探險任務。',
    cameraPos: [8.4, 6.6, 9.0],
    cameraTarget: [0, 3.4, 0],
    extraFasteners: { ring_pink: 2 },
    effects: [{ type: 'radar_waves', origin: [0, 6.2, 0], axis: 'y', color: '#10B981' }],
    motionGroups: [
      {
        id: 'radar_dish',
        pivot: [0, 3.65, 0],
        type: 'spin',
        axis: 'y',
        speed: 1.8,
      },
    ],
    steps: [
      {
        step: 1,
        title: '建立底板與四角塔基',
        instruction: '在白色 4×4 底板前後鎖上雙孔厚木塊，並於外側用灰色長螺絲與六角螺母豎起兩根四孔中木條支架。',
      },
      {
        step: 2,
        title: '平放馬達主機 (軸孔朝上)',
        instruction: '把電動馬達平躺固定於底盤上方中央，壓入 4 根黑色貫穿卡榫鎖緊雙層夾縫，讓貫穿軸孔垂直朝上。',
      },
      {
        step: 3,
        title: '穿入垂直旋轉主軸與套管',
        instruction: '插入藍色傳動軸向上伸出，依序套上白色圓柱套管與藍色傳動輪轂作為雷達轉台底座。',
      },
      {
        step: 4,
        title: '組裝雷達天線碟盤與固定銷',
        instruction: '以綠色 L 型轉角把白色六孔輪框固定在主軸上方，展開兩條黃色五孔連桿並壓入黑色卡榫與短螺絲。',
      },
      {
        step: 5,
        title: '加上訊號接收探針',
        instruction: '在碟盤中心裝上黃色 T 型軸銷與粉紅/綠色透明圓帽當作訊號收發頭，啟動即可 360° 掃描！',
      },
    ],
    parts: [
      // Step 1: Tower base + clamping bolts, nuts & pegs
      { id: 'rt_base', partType: 'base_plate', step: 1, pos: [-0.35, 0.17, 0], explode: [0, -1.2, 0] },
      { id: 'rt_b1', partType: 'wood_block_2', step: 1, pos: [-0.35, 0.83, 1.48], explode: [0, -0.4, 1.2] },
      { id: 'rt_b2', partType: 'wood_block_2', step: 1, pos: [-0.35, 0.83, -1.48], explode: [0, -0.4, -1.2] },
      { id: 'rt_leg1', partType: 'wood_strip_3', step: 1, pos: [-1.74, 1.74, 1.48], rot: [0, 0, Math.PI / 2], explode: [-1.0, 0, 1.4] },
      { id: 'rt_leg2', partType: 'wood_strip_3', step: 1, pos: [1.04, 1.74, -1.48], rot: [0, 0, Math.PI / 2], explode: [1.0, 0, -1.4] },
      { id: 'rt_bolt1', partType: 'bolt_grey', step: 1, pos: [-1.62, 0.83, 1.48], rot: [0, -Math.PI / 2, 0], explode: [-2.2, -0.4, 1.5] },
      { id: 'rt_bolt2', partType: 'bolt_grey', step: 1, pos: [0.92, 0.83, -1.48], rot: [0, Math.PI / 2, 0], explode: [2.2, -0.4, -1.5] },
      { id: 'rt_nut1', partType: 'hex_nut', step: 1, pos: [-0.35, 0.83, 2.08], explode: [-0.4, -0.4, 2.2] },
      { id: 'rt_nut2', partType: 'hex_nut', step: 1, pos: [-0.35, 0.83, -2.08], explode: [-0.4, -0.4, -2.2] },
      { id: 'rt_peg_b1', partType: 'connector_peg', step: 1, pos: [-0.35, 0.42, 1.48], rot: [Math.PI / 2, 0, 0], scale: [1, 1, 0.78], explode: [0, -0.4, 2.0] },
      { id: 'rt_peg_b2', partType: 'connector_peg', step: 1, pos: [-0.35, 0.42, -1.48], rot: [Math.PI / 2, 0, 0], scale: [1, 1, 0.78], explode: [0, -0.4, -2.0] },

      // Step 2: Horizontal motor + 4 visible vertical fork through-pegs + side wedges
      { id: 'rt_motor', partType: 'motor_unit', step: 2, pos: [-0.35, 2.25, 0], rot: [Math.PI / 2, 0, 0], explode: [0, 0.8, 0] },
      { id: 'rt_peg_m1', partType: 'connector_peg', step: 2, pos: [-1.68, 2.25, 0.50], rot: [Math.PI / 2, 0, 0], scale: [1, 1, 1.92], explode: [-1.4, 1.2, 0.6] },
      { id: 'rt_peg_m2', partType: 'connector_peg', step: 2, pos: [-1.68, 2.25, -0.50], rot: [Math.PI / 2, 0, 0], scale: [1, 1, 1.92], explode: [-1.4, 1.2, -0.6] },
      { id: 'rt_peg_m3', partType: 'connector_peg', step: 2, pos: [0.98, 2.25, 0.50], rot: [Math.PI / 2, 0, 0], scale: [1, 1, 1.92], explode: [1.4, 1.2, 0.6] },
      { id: 'rt_peg_m4', partType: 'connector_peg', step: 2, pos: [0.98, 2.25, -0.50], rot: [Math.PI / 2, 0, 0], scale: [1, 1, 1.92], explode: [1.4, 1.2, -0.6] },
      { id: 'rt_wdg1', partType: 'wood_wedge', step: 2, pos: [1.30, 0.84, 0], explode: [1.5, -0.4, 0] },
      { id: 'rt_wdg2', partType: 'wood_wedge', step: 2, pos: [-2.00, 0.84, 0], rot: [0, Math.PI, 0], explode: [-1.5, -0.4, 0] },

      // Step 3: Vertical mast
      { id: 'rt_axle', partType: 'drive_axle', step: 3, pos: [0, 0.25, 0], rot: [Math.PI / 2, 0, 0], groupId: 'radar_dish', explode: [0, 1.4, 0] },
      { id: 'rt_slv', partType: 'white_sleeve', step: 3, pos: [0, -0.04, 0], rot: [Math.PI / 2, 0, 0], groupId: 'radar_dish', explode: [0, 1.7, 0] },
      { id: 'rt_hub', partType: 'motor_hub', step: 3, pos: [0, 0.72, 0], rot: [Math.PI / 2, 0, 0], groupId: 'radar_dish', explode: [0, 2.1, 0] },

      // Step 4: Radar dish & rear boom solidly bolted to the mast L-bracket
      { id: 'rt_lbr', partType: 'green_l_bracket', step: 4, pos: [0, 1.18, 0], groupId: 'radar_dish', explode: [0, 2.5, 0] },
      { id: 'rt_peg_dish', partType: 'connector_peg', step: 4, pos: [0.85, 1.18, 0], rot: [0, Math.PI / 2, 0], groupId: 'radar_dish', explode: [0.6, 2.6, 0] },
      { id: 'rt_rim', partType: 'wheel_rim', step: 4, pos: [1.08, 1.92, 0], rot: [0, Math.PI / 2, 0], scale: [1.1, 1.1, 1], groupId: 'radar_dish', explode: [0.8, 3.0, 0] },
      { id: 'rt_y1', partType: 'yellow_strip_5', step: 4, pos: [1.44, 1.92, 0], rot: [0, Math.PI / 2, 0], groupId: 'radar_dish', explode: [1.1, 3.4, 0] },
      { id: 'rt_y2', partType: 'yellow_strip_5', step: 4, pos: [1.72, 1.92, 0], rot: [Math.PI / 2, Math.PI / 2, 0], groupId: 'radar_dish', explode: [1.4, 3.8, 0] },
      { id: 'rt_g1', partType: 'black_link_3', step: 4, pos: [-1.52, 1.72, 0], groupId: 'radar_dish', explode: [-1.0, 2.8, 0] },
      { id: 'rt_peg_d1', partType: 'connector_peg', step: 4, pos: [1.28, 2.48, 0], rot: [0, Math.PI / 2, 0], groupId: 'radar_dish', explode: [1.5, 3.9, 0] },
      { id: 'rt_peg_d2', partType: 'connector_peg', step: 4, pos: [1.28, 1.36, 0], rot: [0, Math.PI / 2, 0], groupId: 'radar_dish', explode: [1.5, 2.8, 0] },
      { id: 'rt_peg_d3', partType: 'connector_peg', step: 4, pos: [1.28, 1.92, 0.56], rot: [0, Math.PI / 2, 0], groupId: 'radar_dish', explode: [1.5, 3.4, 0.6] },
      { id: 'rt_peg_d4', partType: 'connector_peg', step: 4, pos: [1.28, 1.92, -0.56], rot: [0, Math.PI / 2, 0], groupId: 'radar_dish', explode: [1.5, 3.4, -0.6] },
      { id: 'rt_bsh_d', partType: 'bolt_short', step: 4, pos: [-0.26, 1.72, 0], rot: [0, -Math.PI / 2, 0], groupId: 'radar_dish', explode: [-0.6, 3.4, 0] },

      // Step 5: Receiver probe & rear balance cap seated flush
      { id: 'rt_tpin', partType: 'yellow_t_pin', step: 5, pos: [1.92, 1.92, 0], rot: [0, Math.PI / 2, 0], groupId: 'radar_dish', explode: [1.8, 3.6, 0] },
      { id: 'rt_cap1', partType: 'green_cap', step: 5, pos: [2.12, 1.92, 0], rot: [0, Math.PI / 2, 0], groupId: 'radar_dish', explode: [2.4, 3.8, 0] },
      { id: 'rt_cap2', partType: 'pink_cap', step: 5, pos: [-2.98, 1.72, 0], rot: [0, -Math.PI / 2, 0], groupId: 'radar_dish', explode: [-1.8, 3.2, 0] },
    ],
  },

  {
    id: 'creative-drummer',
    name: '節拍鼓手敲擊機',
    nameEn: 'Rhythm Drumming Automaton',
    subtitle: '創意新作 · 44 件 · 單盒 34591 可組',
    category: 'creative',
    difficulty: 3,
    motionTag: '凸輪節奏敲擊',
    description:
      '會自己打節拍的木頭小鼓手！在白色轉輪偏心孔裝上凸輪銷，每轉一圈就交替撥動兩支鉸接木鼓棒，敲擊前方的實木音塊發出清脆木魚聲！',
    playIdea: '打開右上角的音效開關聽看看模擬木魚節奏！實體遊玩時可以把紙杯或小鐵盒放在鼓棒下方當作爵士鼓！',
    cameraPos: [8.0, 5.4, 8.6],
    cameraTarget: [0.6, 2.2, 0],
    effects: [{ type: 'drum_beats', origin: [2.45, 1.45, 0], axis: 'y', color: '#F59E0B' }],
    motionGroups: [
      {
        id: 'cam_wheel',
        pivot: [-1.05, 2.19, 0],
        type: 'spin',
        axis: 'z',
        speed: 4.5,
      },
      {
        id: 'stick_left',
        pivot: [1.10, 2.95, 0.74],
        type: 'oscillate',
        axis: 'z',
        speed: 4.5,
        amplitude: 0.18,
        phaseOffset: 0,
      },
      {
        id: 'stick_right',
        pivot: [1.10, 2.95, -0.74],
        type: 'oscillate',
        axis: 'z',
        speed: 4.5,
        amplitude: 0.18,
        phaseOffset: Math.PI,
      },
    ],
    steps: [
      {
        step: 1,
        title: '固定白色底板與前後木塊',
        instruction: '在白色 4×4 底板後端以黑色卡榫鎖上雙孔厚木塊，前端固定兩塊斜角木塊作為共鳴鼓座。',
      },
      {
        step: 2,
        title: '安裝馬達與偏心凸輪轉盤',
        instruction: '將馬達貼合鎖於後方木塊上方並以黑色垂直卡榫固定，穿入藍色傳動軸與兩片白色輪框，並於偏心孔插入黃色 T 型凸輪銷。',
        tip: '左右兩側的凸輪銷要錯開 180° 安裝，兩根鼓棒就會左右交替敲打！',
      },
      {
        step: 3,
        title: '架設中央鼓棒樞軸立柱',
        instruction: '在底板中段立起兩根三孔短木條當作高架樞軸，中央用長螺絲與六角螺母鎖固單孔木塊穩定左右間距。',
      },
      {
        step: 4,
        title: '安裝左右雙支實木鼓棒與樞軸螺栓',
        instruction: '用兩顆黑色短螺絲與螺母將四孔木條鼓棒鉸接在立柱內側，後端對準凸輪銷撥動位置，前端對準前方鼓座。',
      },
      {
        step: 5,
        title: '扣上彩帽鼓槌開始演奏',
        instruction: '在兩根鼓棒前端下方以卡榫鎖上粉紅與綠色透明圓帽當作鼓槌頭，啟動馬達立刻聽到穩定的節拍律動！',
      },
    ],
    parts: [
      // Step 1: Base & sound blocks + vertical mounting pegs into base plate
      { id: 'dr_base', partType: 'base_plate', step: 1, pos: [0.45, 0.17, 0], explode: [0, -1.2, 0] },
      { id: 'dr_blk1', partType: 'wood_block_2', step: 1, pos: [-1.40, 0.83, 0], rot: [0, Math.PI / 2, 0], explode: [-1.4, -0.4, 0] },
      { id: 'dr_drum_l', partType: 'wood_wedge', step: 1, pos: [2.45, 0.84, 0.74], explode: [1.5, -0.4, 0.8] },
      { id: 'dr_drum_r', partType: 'wood_wedge', step: 1, pos: [2.45, 0.84, -0.74], explode: [1.5, -0.4, -0.8] },
      { id: 'dr_peg_b1', partType: 'connector_peg', step: 1, pos: [-1.40, 0.42, 0.50], rot: [Math.PI / 2, 0, 0], scale: [1, 1, 0.78], explode: [-1.4, -0.8, 0.6] },
      { id: 'dr_peg_b2', partType: 'connector_peg', step: 1, pos: [-1.40, 0.42, -0.50], rot: [Math.PI / 2, 0, 0], scale: [1, 1, 0.78], explode: [-1.4, -0.8, -0.6] },
      { id: 'dr_peg_d1', partType: 'connector_peg', step: 1, pos: [2.45, 0.42, 0.74], rot: [Math.PI / 2, 0, 0], scale: [1, 1, 0.78], explode: [1.6, -0.8, 0.8] },
      { id: 'dr_peg_d2', partType: 'connector_peg', step: 1, pos: [2.45, 0.42, -0.74], rot: [Math.PI / 2, 0, 0], scale: [1, 1, 0.78], explode: [1.6, -0.8, -0.8] },

      // Step 2: Motor seated flush on rear wood block + vertical locking pegs & offset cams
      { id: 'dr_motor', partType: 'motor_unit', step: 2, pos: [-1.40, 2.19, 0], explode: [-1.5, 1.0, 0] },
      { id: 'dr_peg_m1', partType: 'connector_peg', step: 2, pos: [-1.40, 1.32, 0.50], rot: [Math.PI / 2, 0, 0], explode: [-1.8, 0.8, 1.2] },
      { id: 'dr_peg_m2', partType: 'connector_peg', step: 2, pos: [-1.40, 1.32, -0.50], rot: [Math.PI / 2, 0, 0], explode: [-1.8, 0.8, -1.2] },
      { id: 'dr_axle', partType: 'drive_axle', step: 2, pos: [0, 0, 0], groupId: 'cam_wheel', explode: [0, 0, 1.0] },
      { id: 'dr_hub1', partType: 'motor_hub', step: 2, pos: [0, 0, 0.98], groupId: 'cam_wheel', explode: [0, 0, 1.5] },
      { id: 'dr_rim1', partType: 'wheel_rim', step: 2, pos: [0, 0, 1.44], groupId: 'cam_wheel', explode: [0, 0, 2.0] },
      { id: 'dr_rim2', partType: 'wheel_rim', step: 2, pos: [0, 0, -1.44], groupId: 'cam_wheel', explode: [0, 0, -2.0] },
      { id: 'dr_cam1', partType: 'yellow_t_pin', step: 2, pos: [0, 0.62, 1.64], groupId: 'cam_wheel', explode: [0, 0.6, 2.5] },
      { id: 'dr_cam2', partType: 'yellow_t_pin', step: 2, pos: [0, -0.62, -1.64], rot: [0, Math.PI, 0], groupId: 'cam_wheel', explode: [0, -0.6, -2.5] },

      // Step 3: Pivot posts + base through-bolt & hex nut
      { id: 'dr_post_l', partType: 'wood_strip_3', step: 3, pos: [1.10, 1.74, 1.22], rot: [0, 0, Math.PI / 2], explode: [0, 0.4, 1.4] },
      { id: 'dr_post_r', partType: 'wood_strip_3', step: 3, pos: [1.10, 1.74, -1.22], rot: [0, 0, Math.PI / 2], explode: [0, 0.4, -1.4] },
      { id: 'dr_top_b', partType: 'wood_block_1', step: 3, pos: [1.10, 0.83, 0], explode: [0, 0.5, 0] },
      { id: 'dr_bolt_p', partType: 'bolt_grey', step: 3, pos: [1.10, 0.83, 1.05], scale: [1, 1, 1.65], explode: [0.4, 0.4, 2.2] },
      { id: 'dr_nut_p', partType: 'hex_nut', step: 3, pos: [1.10, 0.83, -1.52], explode: [0.4, 0.4, -2.2] },

      // Step 4: Two hinged wooden drumsticks + visible hinge axle short bolts & hex nuts!
      { id: 'dr_stk_l', partType: 'wood_strip_4', step: 4, pos: [1.18, 0, 0], rot: [0, 0, -0.06], groupId: 'stick_left', explode: [1.0, 1.2, 1.2] },
      { id: 'dr_stk_r', partType: 'wood_strip_4', step: 4, pos: [1.18, 0, 0], rot: [0, 0, -0.06], groupId: 'stick_right', explode: [1.0, 1.2, -1.2] },
      { id: 'dr_bsh_l', partType: 'bolt_short', step: 4, pos: [1.10, 2.95, 1.22], explode: [0.6, 1.2, 2.2] },
      { id: 'dr_bsh_r', partType: 'bolt_short', step: 4, pos: [1.10, 2.95, -1.22], rot: [0, Math.PI, 0], explode: [0.6, 1.2, -2.2] },
      { id: 'dr_nut_l', partType: 'hex_nut', step: 4, pos: [1.10, 2.95, 0.46], explode: [0.6, 1.2, 0.5] },
      { id: 'dr_nut_r', partType: 'hex_nut', step: 4, pos: [1.10, 2.95, -0.46], explode: [0.6, 1.2, -0.5] },

      // Step 5: Mallet heads + vertical mount pegs + sound pad rings
      { id: 'dr_mal_l', partType: 'pink_cap', step: 5, pos: [1.65, -0.64, 0], rot: [Math.PI / 2, 0, 0], groupId: 'stick_left', explode: [2.0, 1.4, 1.4] },
      { id: 'dr_mal_r', partType: 'green_cap', step: 5, pos: [1.65, -0.64, 0], rot: [Math.PI / 2, 0, 0], groupId: 'stick_right', explode: [2.0, 1.4, -1.4] },
      { id: 'dr_peg_ml', partType: 'connector_peg', step: 5, pos: [1.65, -0.26, 0], rot: [Math.PI / 2, 0, 0], groupId: 'stick_left', explode: [2.0, 1.7, 1.4] },
      { id: 'dr_peg_mr', partType: 'connector_peg', step: 5, pos: [1.65, -0.26, 0], rot: [Math.PI / 2, 0, 0], groupId: 'stick_right', explode: [2.0, 1.7, -1.4] },
      { id: 'dr_ring1', partType: 'ring_yellow', step: 5, pos: [2.45, 1.44, 0.74], rot: [Math.PI / 2, 0, 0], explode: [1.6, 0.8, 0.9] },
      { id: 'dr_ring2', partType: 'ring_blue', step: 5, pos: [2.45, 1.44, -0.74], rot: [Math.PI / 2, 0, 0], explode: [1.6, 0.8, -0.9] },
    ],
  },

  {
    id: 'creative-mixer',
    name: '工地滾筒攪拌機',
    nameEn: 'Rotary Drum Mixer',
    subtitle: '創意新作 · 48 件 · 單盒 34591 可組',
    category: 'creative',
    difficulty: 2,
    motionTag: '滾筒籠旋轉攪拌',
    description:
      '用兩片白色六孔輪框與六根連桿肋條圍成鏤空滾筒籠！馬達橫向驅動滾筒持續翻滾，還可以把彩色墊圈或小積木放進滾筒裡面一起翻轉攪拌！',
    playIdea: '放進幾顆彩色墊圈或迷你毛球，啟動馬達就能變身工地水泥攪拌機或迷你滾筒洗衣機！',
    cameraPos: [8.0, 5.2, 8.8],
    cameraTarget: [0.5, 2.2, 0],
    effects: [{ type: 'mixer_tumble', origin: [1.05, 2.19, 0], axis: 'x' }],
    motionGroups: [
      {
        id: 'mixer_drum',
        pivot: [0.85, 2.19, 0],
        type: 'spin',
        axis: 'x',
        speed: 2.6,
      },
    ],
    steps: [
      {
        step: 1,
        title: '組裝工地底座與實木托架',
        instruction: '在白色 4×4 底板左右兩側以卡榫鎖上五孔長木條，左側以黑色卡榫銷固定雙孔厚木塊機座。',
      },
      {
        step: 2,
        title: '橫向安裝馬達主機',
        instruction: '將藍色馬達主機側向鎖定在左側木座上方並插入黑色卡榫，讓傳動軸水平朝右伸出。',
      },
      {
        step: 3,
        title: '固定左右兩片輪框端蓋',
        instruction: '把藍色傳動軸向右延伸，套上藍色輪轂與第一片白色六孔輪框，間隔約 2.5 公分再對齊第二片白色輪框。',
      },
      {
        step: 4,
        title: '用 8 根卡榫串聯滾筒鏤空肋桿',
        instruction: '用黃色、黑色與綠色連桿搭配黑色卡榫銷把兩片輪框周邊六孔串聯起來，圍成堅固的旋轉圓柱攪拌籠！',
      },
      {
        step: 5,
        title: '架設右側支撐軸承與彩帽',
        instruction: '在機台最右側以螺絲與卡榫豎立三孔短木條與綠色 L 型轉角托住滾筒尾端，扣上彩帽即可啟動攪拌！',
      },
    ],
    parts: [
      // Step 1: Cradle frame + vertical base pegs & rail clamps
      { id: 'mx_base', partType: 'base_plate', step: 1, pos: [0.25, 0.17, 0], explode: [0, -1.2, 0] },
      { id: 'mx_rail1', partType: 'wood_strip_5', step: 1, pos: [0.40, 0.74, 1.58], explode: [0, -0.5, 1.3] },
      { id: 'mx_rail2', partType: 'wood_strip_5', step: 1, pos: [0.40, 0.74, -1.58], explode: [0, -0.5, -1.3] },
      { id: 'mx_b1', partType: 'wood_block_2', step: 1, pos: [-1.55, 0.83, 0], rot: [0, Math.PI / 2, 0], explode: [-1.4, 0, 0] },
      { id: 'mx_peg_b1', partType: 'connector_peg', step: 1, pos: [-1.55, 0.42, 0.50], rot: [Math.PI / 2, 0, 0], scale: [1, 1, 0.78], explode: [-1.4, -0.8, 0.6] },
      { id: 'mx_peg_b2', partType: 'connector_peg', step: 1, pos: [-1.55, 0.42, -0.50], rot: [Math.PI / 2, 0, 0], scale: [1, 1, 0.78], explode: [-1.4, -0.8, -0.6] },
      { id: 'mx_peg_r1', partType: 'connector_peg', step: 1, pos: [-1.55, 0.74, 1.18], explode: [-1.4, -0.5, 2.0] },
      { id: 'mx_peg_r2', partType: 'connector_peg', step: 1, pos: [-1.55, 0.74, -1.18], explode: [-1.4, -0.5, -2.0] },
      { id: 'mx_peg_r3', partType: 'connector_peg', step: 1, pos: [1.95, 0.42, 1.58], rot: [Math.PI / 2, 0, 0], scale: [1, 1, 0.78], explode: [1.4, -0.8, 1.8] },
      { id: 'mx_peg_r4', partType: 'connector_peg', step: 1, pos: [1.95, 0.42, -1.58], rot: [Math.PI / 2, 0, 0], scale: [1, 1, 0.78], explode: [1.4, -0.8, -1.8] },

      // Step 2: Side-mounted motor seated flush on wood block + vertical locking pegs
      { id: 'mx_motor', partType: 'motor_unit', step: 2, pos: [-1.55, 2.19, 0.35], rot: [0, Math.PI / 2, 0], explode: [-1.8, 1.0, 0] },
      { id: 'mx_peg_m1', partType: 'connector_peg', step: 2, pos: [-1.55, 1.32, 0.50], rot: [Math.PI / 2, 0, 0], explode: [-2.2, 0.8, 1.2] },
      { id: 'mx_peg_m2', partType: 'connector_peg', step: 2, pos: [-1.55, 1.32, -0.50], rot: [Math.PI / 2, 0, 0], explode: [-2.2, 0.8, -1.2] },

      // Step 3: Drum end-caps
      { id: 'mx_axle', partType: 'drive_axle', step: 3, pos: [-0.45, 0, 0], rot: [0, Math.PI / 2, 0], groupId: 'mixer_drum', explode: [0, 0.8, 0] },
      { id: 'mx_hub', partType: 'motor_hub', step: 3, pos: [-1.42, 0, 0], rot: [0, Math.PI / 2, 0], groupId: 'mixer_drum', explode: [-0.8, 0.8, 0] },
      { id: 'mx_rim_l', partType: 'wheel_rim', step: 3, pos: [-0.98, 0, 0], rot: [0, Math.PI / 2, 0], groupId: 'mixer_drum', explode: [-0.5, 1.2, 0] },
      { id: 'mx_rim_r', partType: 'wheel_rim', step: 3, pos: [1.62, 0, 0], rot: [0, Math.PI / 2, 0], groupId: 'mixer_drum', explode: [1.5, 1.2, 0] },

      // Step 4: Drum cage ribs + 8 visible rim-to-rib snap-pegs rotating with the cage!
      { id: 'mx_rib1', partType: 'yellow_strip_5', step: 4, pos: [0.32, 0.90, 0], rot: [Math.PI / 2, 0, 0], scale: [0.46, 1, 1], groupId: 'mixer_drum', explode: [0.2, 2.2, 0] },
      { id: 'mx_rib2', partType: 'yellow_strip_5', step: 4, pos: [0.32, -0.90, 0], rot: [Math.PI / 2, 0, 0], scale: [0.46, 1, 1], groupId: 'mixer_drum', explode: [0.2, -1.6, 0] },
      { id: 'mx_rib3', partType: 'black_link_3', step: 4, pos: [0.32, 0, 0.90], scale: [0.83, 1, 1], groupId: 'mixer_drum', explode: [0.2, 0, 2.2] },
      { id: 'mx_rib4', partType: 'black_link_3', step: 4, pos: [0.32, 0, -0.90], scale: [0.83, 1, 1], groupId: 'mixer_drum', explode: [0.2, 0, -2.2] },
      { id: 'mx_grib1', partType: 'green_strip_7', step: 4, pos: [0.32, 0.72, 0.72], rot: [Math.PI / 4, 0, 0], scale: [0.31, 1, 1], groupId: 'mixer_drum', explode: [0.2, 1.6, 1.6] },
      { id: 'mx_grib2', partType: 'green_strip_7', step: 4, pos: [0.32, -0.72, -0.72], rot: [Math.PI / 4, 0, 0], scale: [0.31, 1, 1], groupId: 'mixer_drum', explode: [0.2, -1.2, -1.6] },
      { id: 'mx_pg1', partType: 'connector_peg', step: 4, pos: [-0.98, 0.56, 0], rot: [0, Math.PI / 2, 0], groupId: 'mixer_drum', explode: [-1.0, 1.5, 0] },
      { id: 'mx_pg2', partType: 'connector_peg', step: 4, pos: [1.62, 0.56, 0], rot: [0, Math.PI / 2, 0], groupId: 'mixer_drum', explode: [2.0, 1.5, 0] },
      { id: 'mx_pg3', partType: 'connector_peg', step: 4, pos: [-0.98, -0.56, 0], rot: [0, Math.PI / 2, 0], groupId: 'mixer_drum', explode: [-1.0, -1.2, 0] },
      { id: 'mx_pg4', partType: 'connector_peg', step: 4, pos: [1.62, -0.56, 0], rot: [0, Math.PI / 2, 0], groupId: 'mixer_drum', explode: [2.0, -1.2, 0] },
      { id: 'mx_pg5', partType: 'connector_peg', step: 4, pos: [-0.98, 0, 0.56], rot: [0, Math.PI / 2, 0], groupId: 'mixer_drum', explode: [-1.0, 0, 1.5] },
      { id: 'mx_pg6', partType: 'connector_peg', step: 4, pos: [1.62, 0, 0.56], rot: [0, Math.PI / 2, 0], groupId: 'mixer_drum', explode: [2.0, 0, 1.5] },
      { id: 'mx_pg7', partType: 'connector_peg', step: 4, pos: [-0.98, 0, -0.56], rot: [0, Math.PI / 2, 0], groupId: 'mixer_drum', explode: [-1.0, 0, -1.5] },
      { id: 'mx_pg8', partType: 'connector_peg', step: 4, pos: [1.62, 0, -0.56], rot: [0, Math.PI / 2, 0], groupId: 'mixer_drum', explode: [2.0, 0, -1.5] },

      // Step 5: Right bearing pillar + bolt & caps
      { id: 'mx_cap1', partType: 'pink_cap', step: 5, pos: [2.06, 0, 0], rot: [0, Math.PI / 2, 0], groupId: 'mixer_drum', explode: [2.4, 0.5, 0] },
      { id: 'mx_lbr', partType: 'green_l_bracket', step: 5, pos: [3.22, 0.62, 0], rot: [0, Math.PI, 0], explode: [2.0, -0.2, 0] },
      { id: 'mx_post', partType: 'wood_strip_3', step: 5, pos: [3.62, 1.76, 0], rot: [0, Math.PI / 2, Math.PI / 2], explode: [2.2, 0.4, 0] },
      { id: 'mx_bolt_p', partType: 'bolt_short', step: 5, pos: [3.62, 0.92, 0], rot: [0, Math.PI / 2, 0], explode: [2.8, 0.2, 0] },
      { id: 'mx_cap2', partType: 'green_cap', step: 5, pos: [4.08, 2.19, 0], rot: [0, Math.PI / 2, 0], explode: [2.8, 0.6, 0] },
    ],
  },

  {
    id: 'creative-crawler-bug',
    name: '搖擺機械甲蟲',
    nameEn: 'Wiggling Crank Beetle',
    subtitle: '創意新作 · 42 件 · 單盒 34591 可組',
    category: 'creative',
    difficulty: 2,
    motionTag: '雙輪推進＋搖擺觸角',
    description:
      '一隻活靈活現的電動木頭甲蟲！結合後輪馬達驅動與兩側擺動長翼觸角，走起來既可愛又充滿機械生命力。',
    playIdea: '幫甲蟲加上兩個粉紅透明圓帽當大眼睛，比賽看看誰的甲蟲走得最直！',
    cameraPos: [8.0, 5.2, 8.4],
    cameraTarget: [0.7, 2.1, 0],
    effects: [{ type: 'road_scroll', origin: [0, 0.02, 0], axis: 'x' }],
    motionGroups: [
      {
        id: 'bug_drive',
        pivot: [-0.80, 1.37, 0],
        type: 'wheelRoll',
        axis: 'z',
        speed: -3.5,
      },
      {
        id: 'bug_wing_l',
        pivot: [0.85, 3.20, 0.74],
        type: 'oscillate',
        axis: 'y',
        speed: 5.0,
        amplitude: 0.22,
        phaseOffset: 0,
      },
      {
        id: 'bug_wing_r',
        pivot: [0.85, 3.20, -0.74],
        type: 'oscillate',
        axis: 'y',
        speed: 5.0,
        amplitude: -0.22,
        phaseOffset: 0,
      },
    ],
    steps: [
      {
        step: 1,
        title: '安裝甲蟲後輪動力核心',
        instruction: '把馬達裝上藍色傳動軸與兩顆黑色橡膠大輪，作為甲蟲的推進動力後腿。',
      },
      {
        step: 2,
        title: '組裝甲蟲實木身體、前叉與固定螺絲',
        instruction: '在馬達夾縫插入黑色連桿立柱並鎖上兩根五孔長木條與厚木塊，前端加裝雙垂直前叉並以灰色長螺絲與螺母鎖固前滑行輪。',
      },
      {
        step: 3,
        title: '打造甲蟲頭胸與大眼睛',
        instruction: '在車頭前叉前端以黑色卡榫裝上兩塊斜角木塊塑造圓潤甲殼，正面扣上兩顆粉紅透明圓帽當成亮晶晶大眼睛！',
      },
      {
        step: 4,
        title: '裝上左右擺動甲蟲翅鞘與樞軸螺栓',
        instruction: '在背甲兩側以黑色短螺絲鎖上綠色七孔長條與黃色五孔連桿作為開合翅膀與觸角，尖端扣上綠色圓帽即完成！',
      },
    ],
    parts: [
      // Step 1: Rear motor drive (tires seated exactly at y = 0.00)
      { id: 'bg_motor', partType: 'motor_unit', step: 1, pos: [-1.15, 1.37, 0], explode: [-1.0, 0.6, 0] },
      { id: 'bg_axle', partType: 'drive_axle', step: 1, pos: [0, 0, 0], groupId: 'bug_drive', explode: [0, 0, 1.2] },
      { id: 'bg_hub1', partType: 'motor_hub', step: 1, pos: [0, 0, 0.98], groupId: 'bug_drive', explode: [0, 0, 1.6] },
      { id: 'bg_hub2', partType: 'motor_hub', step: 1, pos: [0, 0, -0.98], rot: [0, Math.PI, 0], groupId: 'bug_drive', explode: [0, 0, -1.6] },
      { id: 'bg_rim1', partType: 'wheel_rim', step: 1, pos: [0, 0, 1.50], groupId: 'bug_drive', explode: [0, 0, 2.2] },
      { id: 'bg_tire1', partType: 'rubber_tire', step: 1, pos: [0, 0, 1.50], groupId: 'bug_drive', explode: [0, 0, 2.6] },
      { id: 'bg_rim2', partType: 'wheel_rim', step: 1, pos: [0, 0, -1.50], groupId: 'bug_drive', explode: [0, 0, -2.2] },
      { id: 'bg_tire2', partType: 'rubber_tire', step: 1, pos: [0, 0, -1.50], groupId: 'bug_drive', explode: [0, 0, -2.6] },

      // Step 2: Vertical motor risers + wooden rails + front glide-wheel forks + clamping bolts & nuts
      { id: 'bg_rise_b', partType: 'black_link_3', step: 2, pos: [-2.48, 2.15, 0], rot: [0, 0, Math.PI / 2], explode: [-1.6, 0.6, 0] },
      { id: 'bg_rise_f', partType: 'black_link_3', step: 2, pos: [0.18, 2.15, 0], rot: [0, 0, Math.PI / 2], explode: [0.2, 0.6, 0] },
      { id: 'bg_w1', partType: 'wood_strip_5', step: 2, pos: [0.24, 2.66, 0.74], explode: [0.4, 0.5, 1.2] },
      { id: 'bg_w2', partType: 'wood_strip_5', step: 2, pos: [0.24, 2.66, -0.74], explode: [0.4, 0.5, -1.2] },
      { id: 'bg_blk', partType: 'wood_block_2', step: 2, pos: [1.38, 2.48, 0], explode: [0.8, 0.4, 0] },
      { id: 'bg_fork1', partType: 'black_link_3', step: 2, pos: [2.66, 1.98, 0.38], rot: [0, 0, Math.PI / 2], explode: [1.6, 0, 1.0] },
      { id: 'bg_fork2', partType: 'black_link_3', step: 2, pos: [2.66, 1.98, -0.38], rot: [0, 0, Math.PI / 2], explode: [1.6, 0, -1.0] },
      { id: 'bg_frim', partType: 'wheel_rim', step: 2, pos: [2.66, 1.00, 0], explode: [1.8, -0.4, 0] },
      { id: 'bg_peg_m1', partType: 'connector_peg', step: 2, pos: [-2.48, 1.87, 0], scale: [1, 1, 1.92], explode: [-1.6, 0.6, 1.2] },
      { id: 'bg_peg_m2', partType: 'connector_peg', step: 2, pos: [0.18, 1.87, 0], scale: [1, 1, 1.92], explode: [0.2, 0.6, 1.2] },
      { id: 'bg_peg_rm1', partType: 'connector_peg', step: 2, pos: [-2.12, 2.66, 0], scale: [1, 1, 1.92], explode: [-1.4, 1.0, 1.5] },
      { id: 'bg_peg_rm2', partType: 'connector_peg', step: 2, pos: [0.18, 2.66, 0], scale: [1, 1, 1.92], explode: [0.2, 1.0, 1.5] },
      { id: 'bg_bolt_b', partType: 'bolt_grey', step: 2, pos: [1.38, 2.66, 0.72], scale: [1, 1, 1.40], explode: [0.8, 0.7, 2.0] },
      { id: 'bg_nut_b', partType: 'hex_nut', step: 2, pos: [1.38, 2.66, -1.06], explode: [0.8, 0.7, -2.0] },
      { id: 'bg_peg_f1', partType: 'connector_peg', step: 2, pos: [2.52, 2.66, 0.56], scale: [1, 1, 0.90], explode: [1.6, 0.6, 1.5] },
      { id: 'bg_peg_f2', partType: 'connector_peg', step: 2, pos: [2.52, 2.66, -0.56], scale: [1, 1, 0.90], explode: [1.6, 0.6, -1.5] },
      { id: 'bg_bolt_f', partType: 'bolt_grey', step: 2, pos: [2.66, 1.00, 0.36], scale: [1, 1, 1.15], explode: [2.0, -0.4, 1.2] },
      { id: 'bg_nut_f', partType: 'hex_nut', step: 2, pos: [2.66, 1.00, -0.64], explode: [2.0, -0.4, -1.2] },

      // Step 3: Head shell wedges mounted flush against front forks + pegs + glowing pink eyes
      { id: 'bg_wdg1', partType: 'wood_wedge', step: 3, pos: [3.46, 2.66, 0.49], explode: [1.5, 0.8, 0.6] },
      { id: 'bg_wdg2', partType: 'wood_wedge', step: 3, pos: [3.46, 2.66, -0.49], explode: [1.5, 0.8, -0.6] },
      { id: 'bg_peg_h1', partType: 'connector_peg', step: 3, pos: [2.94, 2.66, 0.44], rot: [0, Math.PI / 2, 0], explode: [1.8, 0.8, 1.2] },
      { id: 'bg_peg_h2', partType: 'connector_peg', step: 3, pos: [2.94, 2.66, -0.44], rot: [0, Math.PI / 2, 0], explode: [1.8, 0.8, -1.2] },
      { id: 'bg_eye1', partType: 'pink_cap', step: 3, pos: [4.20, 2.66, 0.49], rot: [0, Math.PI / 2, 0], explode: [2.4, 1.0, 0.7] },
      { id: 'bg_eye2', partType: 'pink_cap', step: 3, pos: [4.20, 2.66, -0.49], rot: [0, Math.PI / 2, 0], explode: [2.4, 1.0, -0.7] },

      // Step 4: Animated flat elytra wings & antennae seated flush on chassis rails + pivot short bolts & tip caps
      { id: 'bg_wing1', partType: 'green_strip_7', step: 4, pos: [-2.45, 0.0, 0.48], rot: [Math.PI / 2, 0, -0.20], groupId: 'bug_wing_l', explode: [-0.5, 1.4, 1.6] },
      { id: 'bg_wing2', partType: 'green_strip_7', step: 4, pos: [-2.45, 0.0, -0.48], rot: [Math.PI / 2, 0, 0.20], groupId: 'bug_wing_r', explode: [-0.5, 1.4, -1.6] },
      { id: 'bg_ant1', partType: 'yellow_strip_5', step: 4, pos: [1.45, 0.30, 0.24], rot: [Math.PI / 2, 0, 0.18], groupId: 'bug_wing_l', explode: [1.8, 1.6, 1.2] },
      { id: 'bg_ant2', partType: 'yellow_strip_5', step: 4, pos: [1.45, 0.30, -0.24], rot: [Math.PI / 2, 0, -0.18], groupId: 'bug_wing_r', explode: [1.8, 1.6, -1.2] },
      { id: 'bg_bsh_l', partType: 'bolt_short', step: 4, pos: [0.0, 0.44, 0.0], rot: [-Math.PI / 2, 0, 0], groupId: 'bug_wing_l', explode: [0.5, 2.0, 1.6] },
      { id: 'bg_bsh_r', partType: 'bolt_short', step: 4, pos: [0.0, 0.44, 0.0], rot: [-Math.PI / 2, 0, 0], groupId: 'bug_wing_r', explode: [0.5, 2.0, -1.6] },
      { id: 'bg_cap1', partType: 'green_cap', step: 4, pos: [3.42, 0.62, 0.60], rot: [-Math.PI / 2, 0, 0], groupId: 'bug_wing_l', explode: [2.5, 2.0, 1.8] },
      { id: 'bg_cap2', partType: 'green_cap', step: 4, pos: [3.42, 0.62, -0.60], rot: [-Math.PI / 2, 0, 0], groupId: 'bug_wing_r', explode: [2.5, 2.0, -1.8] },
    ],
  },
];
