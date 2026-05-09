// 盒型模板数据 —— 每个尺寸都是毫米级精确的
export interface BoxTemplate {
  id: string;
  name: string;
  nameEn: string;
  category: string;        // 分类：折叠盒、管式盒、异形盒等
  description: string;
  // 所有尺寸单位：mm
  defaultDimensions: {
    width: number;
    height: number;
    depth: number;
  };
  // 2D刀版线的SVG路径数据
  dielineGenerator: (w: number, h: number, d: number) => string;
  // 3D模型的关键尺寸比例
  model3D: {
    type: 'box' | 'tube' | 'bag' | 'bottle';
    // 各面的UV映射区域
    faces: {
      name: string;        // 面的名称
      uvRegion: string;    // 在刀版图上的位置
    }[];
  };
}

export const BOX_TEMPLATES: BoxTemplate[] = [
  // ========== 折叠盒系列 ==========
  {
    id: 'tuck-end-top',
    name: '插口式折叠盒',
    nameEn: 'Tuck End Box',
    category: '折叠盒',
    description: '最常见的包装盒型，上下都有插口，适合大多数轻量产品',
    defaultDimensions: { width: 80, height: 120, depth: 40 },
    dielineGenerator: generateTuckEndBox,
    model3D: {
      type: 'box',
      faces: [
        { name: '正面', uvRegion: 'front' },
        { name: '背面', uvRegion: 'back' },
        { name: '左侧面', uvRegion: 'left' },
        { name: '右侧面', uvRegion: 'right' },
        { name: '顶面', uvRegion: 'top' },
        { name: '底面', uvRegion: 'bottom' },
      ]
    }
  },
  {
    id: 'auto-lock-bottom',
    name: '自锁底盒',
    nameEn: 'Auto Lock Bottom Box',
    category: '折叠盒',
    description: '底部自动锁合，无需胶水，适合需要快速组装的场景',
    defaultDimensions: { width: 80, height: 150, depth: 40 },
    dielineGenerator: generateAutoLockBox,
    model3D: {
      type: 'box',
      faces: [
        { name: '正面', uvRegion: 'front' },
        { name: '背面', uvRegion: 'back' },
        { name: '左侧面', uvRegion: 'left' },
        { name: '右侧面', uvRegion: 'right' },
        { name: '顶面', uvRegion: 'top' },
        { name: '底面', uvRegion: 'bottom' },
      ]
    }
  },
  {
    id: 'sleeve-box',
    name: '套筒盒',
    nameEn: 'Sleeve Box',
    category: '折叠盒',
    description: '外套+内盒结构，开箱体验好，适合礼品和高端产品',
    defaultDimensions: { width: 100, height: 150, depth: 50 },
    dielineGenerator: generateSleeveBox,
    model3D: {
      type: 'box',
      faces: [
        { name: '正面', uvRegion: 'front' },
        { name: '背面', uvRegion: 'back' },
        { name: '左侧面', uvRegion: 'left' },
        { name: '右侧面', uvRegion: 'right' },
      ]
    }
  },
  {
    id: 'mailer-box',
    name: '飞机盒',
    nameEn: 'Mailer Box',
    category: '折叠盒',
    description: '电商快递首选，自带翻盖锁扣，无需额外胶带',
    defaultDimensions: { width: 200, height: 150, depth: 60 },
    dielineGenerator: generateMailerBox,
    model3D: {
      type: 'box',
      faces: [
        { name: '正面', uvRegion: 'front' },
        { name: '背面', uvRegion: 'back' },
        { name: '左侧面', uvRegion: 'left' },
        { name: '右侧面', uvRegion: 'right' },
        { name: '顶面', uvRegion: 'top' },
      ]
    }
  },
  {
    id: 'gable-box',
    name: '屋顶盒',
    nameEn: 'Gable Box',
    category: '折叠盒',
    description: '顶部有提手的屋顶造型，适合食品、烘焙产品',
    defaultDimensions: { width: 100, height: 180, depth: 70 },
    dielineGenerator: generateGableBox,
    model3D: {
      type: 'box',
      faces: [
        { name: '正面', uvRegion: 'front' },
        { name: '背面', uvRegion: 'back' },
        { name: '左侧面', uvRegion: 'left' },
        { name: '右侧面', uvRegion: 'right' },
      ]
    }
  },

  // ========== 管式盒系列 ==========
  {
    id: 'round-tube',
    name: '圆管盒',
    nameEn: 'Round Tube',
    category: '管式盒',
    description: '圆柱形包装，适合茶叶、化妆品、蜡烛等',
    defaultDimensions: { width: 80, height: 120, depth: 80 },
    dielineGenerator: generateRoundTube,
    model3D: {
      type: 'tube',
      faces: [
        { name: '侧面', uvRegion: 'body' },
        { name: '顶面', uvRegion: 'top' },
        { name: '底面', uvRegion: 'bottom' },
      ]
    }
  },
  {
    id: 'hexagonal-tube',
    name: '六角管盒',
    nameEn: 'Hexagonal Tube',
    category: '管式盒',
    description: '六角形截面，视觉独特，适合高端茶叶、巧克力',
    defaultDimensions: { width: 90, height: 140, depth: 90 },
    dielineGenerator: generateHexTube,
    model3D: {
      type: 'tube',
      faces: [
        { name: '侧面', uvRegion: 'body' },
        { name: '顶面', uvRegion: 'top' },
        { name: '底面', uvRegion: 'bottom' },
      ]
    }
  },

  // ========== 袋型系列 ==========
  {
    id: 'stand-up-pouch',
    name: '自立袋',
    nameEn: 'Stand Up Pouch',
    category: '软包装',
    description: '底部有折叠可自立，适合零食、咖啡、宠物食品',
    defaultDimensions: { width: 120, height: 200, depth: 60 },
    dielineGenerator: generateStandUpPouch,
    model3D: {
      type: 'bag',
      faces: [
        { name: '正面', uvRegion: 'front' },
        { name: '背面', uvRegion: 'back' },
      ]
    }
  },
  {
    id: 'flat-pouch',
    name: '三边封袋',
    nameEn: 'Flat Pouch',
    category: '软包装',
    description: '三面封口的扁平袋，适合调料包、试用装、小包装',
    defaultDimensions: { width: 100, height: 150, depth: 0 },
    dielineGenerator: generateFlatPouch,
    model3D: {
      type: 'bag',
      faces: [
        { name: '正面', uvRegion: 'front' },
        { name: '背面', uvRegion: 'back' },
      ]
    }
  },
  {
    id: 'gusset-bag',
    name: '风琴袋',
    nameEn: 'Gusset Bag',
    category: '软包装',
    description: '两侧有风琴褶，容量大，适合大包装食品、咖啡豆',
    defaultDimensions: { width: 150, height: 250, depth: 80 },
    dielineGenerator: generateGussetBag,
    model3D: {
      type: 'bag',
      faces: [
        { name: '正面', uvRegion: 'front' },
        { name: '背面', uvRegion: 'back' },
        { name: '左侧面', uvRegion: 'left' },
        { name: '右侧面', uvRegion: 'right' },
      ]
    }
  },
];

// ========== 刀版线生成函数 ==========

// 插口式折叠盒
function generateTuckEndBox(w: number, h: number, d: number): string {
  const flap = d * 0.4;
  const glue = 15; // 粘口宽度
  const totalW = glue + d + w + d + 10;
  const totalH = flap + h + flap + 10;

  return `<svg xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 ${totalW} ${totalH}"
    width="${totalW}mm" height="${totalH}mm">
    <style>
      .cut { fill:none; stroke:#000; stroke-width:0.3; }
      .fold { fill:none; stroke:#000; stroke-width:0.3; stroke-dasharray:4,2; }
      .bleed { fill:none; stroke:#ff0000; stroke-width:0.15; stroke-dasharray:1,1; }
      .safe { fill:none; stroke:#00aa00; stroke-width:0.15; stroke-dasharray:2,2; }
      .label { font-size:3px; fill:#888; font-family:Arial; }
    </style>

    <!-- 粘口 -->
    <path d="M ${5} ${flap+5+5} L ${5+glue} ${flap+5} L ${5+glue} ${flap+h+5} L ${5} ${flap+h+5-5}" class="cut"/>

    <!-- 左侧面 -->
    <rect x="${5+glue}" y="${flap+5}" width="${d}" height="${h}" class="cut"/>

    <!-- 正面 -->
    <rect x="${5+glue+d}" y="${flap+5}" width="${w}" height="${h}" class="cut"/>
    <line x1="${5+glue+d}" y1="${flap+5}" x2="${5+glue+d}" y2="${flap+h+5}" class="fold"/>

    <!-- 右侧面 -->
    <rect x="${5+glue+d+w}" y="${flap+5}" width="${d}" height="${h}" class="cut"/>
    <line x1="${5+glue+d+w}" y1="${flap+5}" x2="${5+glue+d+w}" y2="${flap+h+5}" class="fold"/>

    <!-- 顶部插口 -->
    <path d="M ${5+glue} ${flap+5}
             L ${5+glue+d*0.3} ${5}
             L ${5+glue+d+w+d-d*0.3} ${5}
             L ${5+glue+d+w+d} ${flap+5}" class="cut"/>
    <line x1="${5+glue}" y1="${flap+5}" x2="${5+glue+d+w+d}" y2="${flap+5}" class="fold"/>

    <!-- 底部插口 -->
    <path d="M ${5+glue} ${flap+h+5}
             L ${5+glue+d*0.3} ${flap+h+flap+5}
             L ${5+glue+d+w+d-d*0.3} ${flap+h+flap+5}
             L ${5+glue+d+w+d} ${flap+h+5}" class="cut"/>
    <line x1="${5+glue}" y1="${flap+h+5}" x2="${5+glue+d+w+d}" y2="${flap+h+5}" class="fold"/>

    <!-- 安全区域线 -->
    <rect x="${5+glue+d+3}" y="${flap+5+3}" width="${w-6}" height="${h-6}" class="safe"/>

    <!-- 出血区域线 -->
    <rect x="${5+glue+d-3}" y="${flap+5-3}" width="${w+6}" height="${h+6}" class="bleed"/>

    <!-- 标注 -->
    <text x="${5+glue+d+w/2}" y="${flap+h+flap+5+4}" text-anchor="middle" class="label">正面 ${w}×${h}mm</text>
  </svg>`;
}

// 自锁底盒
function generateAutoLockBox(w: number, h: number, d: number): string {
  const flap = d * 0.45;
  const lockTab = d * 0.6;
  const totalW = d + w + d + 10;
  const totalH = flap + h + lockTab + 10;

  return `<svg xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 ${totalW} ${totalH}"
    width="${totalW}mm" height="${totalH}mm">
    <style>
      .cut { fill:none; stroke:#000; stroke-width:0.3; }
      .fold { fill:none; stroke:#000; stroke-width:0.3; stroke-dasharray:4,2; }
      .label { font-size:3px; fill:#888; font-family:Arial; }
    </style>

    <!-- 左侧面 -->
    <rect x="5" y="${flap+5}" width="${d}" height="${h}" class="cut"/>

    <!-- 正面 -->
    <rect x="${5+d}" y="${flap+5}" width="${w}" height="${h}" class="cut"/>
    <line x1="${5+d}" y1="${flap+5}" x2="${5+d}" y2="${flap+h+5}" class="fold"/>

    <!-- 右侧面 -->
    <rect x="${5+d+w}" y="${flap+5}" width="${d}" height="${h}" class="cut"/>
    <line x1="${5+d+w}" y1="${flap+5}" x2="${5+d+w}" y2="${flap+h+5}" class="fold"/>

    <!-- 顶部翻盖 -->
    <path d="M 5 ${flap+5} L ${5+d*0.4} 5 L ${5+d+w+d-d*0.4} 5 L ${5+d+w+d} ${flap+5}" class="cut"/>
    <line x1="5" y1="${flap+5}" x2="${5+d+w+d}" y2="${flap+5}" class="fold"/>

    <!-- 底部自锁结构 -->
    <rect x="5" y="${flap+h+5}" width="${d}" height="${lockTab}" class="cut"/>
    <rect x="${5+d}" y="${flap+h+5}" width="${w}" height="${lockTab*0.7}" class="cut"/>
    <rect x="${5+d+w}" y="${flap+h+5}" width="${d}" height="${lockTab}" class="cut"/>
    <line x1="5" y1="${flap+h+5}" x2="${5+d+w+d}" y2="${flap+h+5}" class="fold"/>

    <text x="${5+d+w/2}" y="${flap+h+lockTab+5+4}" text-anchor="middle" class="label">自锁底 ${w}×${h}×${d}mm</text>
  </svg>`;
}

// 套筒盒
function generateSleeveBox(w: number, h: number, d: number): string {
  const totalW = d + w + d + 10;
  const totalH = d*0.5 + h + d*0.3 + 10;

  return `<svg xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 ${totalW} ${totalH}"
    width="${totalW}mm" height="${totalH}mm">
    <style>
      .cut { fill:none; stroke:#000; stroke-width:0.3; }
      .fold { fill:none; stroke:#000; stroke-width:0.3; stroke-dasharray:4,2; }
      .label { font-size:3px; fill:#888; font-family:Arial; }
    </style>

    <!-- 左侧 -->
    <rect x="5" y="${d*0.5+5}" width="${d}" height="${h}" class="cut"/>

    <!-- 正面 -->
    <rect x="${5+d}" y="${d*0.5+5}" width="${w}" height="${h}" class="cut"/>
    <line x1="${5+d}" y1="${d*0.5+5}" x2="${5+d}" y2="${d*0.5+h+5}" class="fold"/>

    <!-- 右侧 -->
    <rect x="${5+d+w}" y="${d*0.5+5}" width="${d}" height="${h}" class="cut"/>
    <line x1="${5+d+w}" y1="${d*0.5+5}" x2="${5+d+w}" y2="${d*0.5+h+5}" class="fold"/>

    <!-- 顶部翻边 -->
    <rect x="5" y="5" width="${d+w+d}" height="${d*0.5}" class="cut"/>
    <line x1="5" y1="${d*0.5+5}" x2="${5+d+w+d}" y2="${d*0.5+5}" class="fold"/>

    <!-- 底部封口 -->
    <rect x="5" y="${d*0.5+h+5}" width="${d+w+d}" height="${d*0.3}" class="cut"/>
    <line x1="5" y1="${d*0.5+h+5}" x2="${5+d+w+d}" y2="${d*0.5+h+5}" class="fold"/>

    <text x="${5+d+w/2}" y="${d*0.5+h+d*0.3+5+4}" text-anchor="middle" class="label">套筒 ${w}×${h}×${d}mm</text>
  </svg>`;
}

// 飞机盒
function generateMailerBox(w: number, h: number, d: number): string {
  const flap = d * 0.6;
  const totalW = flap + d + w + d + flap + 10;
  const totalH = d + h + 10;

  return `<svg xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 ${totalW} ${totalH}"
    width="${totalW}mm" height="${totalH}mm">
    <style>
      .cut { fill:none; stroke:#000; stroke-width:0.3; }
      .fold { fill:none; stroke:#000; stroke-width:0.3; stroke-dasharray:4,2; }
      .label { font-size:3px; fill:#888; font-family:Arial; }
    </style>

    <!-- 左翻盖 -->
    <path d="M 5 ${d+5} L ${5+flap} ${d*0.3+5} L ${5+flap} ${h+d-d*0.3+5} L ${5} ${h+d+5}" class="cut"/>

    <!-- 左侧面 -->
    <rect x="${5+flap}" y="${d+5}" width="${d}" height="${h}" class="cut"/>
    <line x1="${5+flap}" y1="${d+5}" x2="${5+flap}" y2="${h+d+5}" class="fold"/>

    <!-- 底面/正面 -->
    <rect x="${5+flap+d}" y="${d+5}" width="${w}" height="${h}" class="cut"/>
    <line x1="${5+flap+d}" y1="${d+5}" x2="${5+flap+d}" y2="${h+d+5}" class="fold"/>

    <!-- 右侧面 -->
    <rect x="${5+flap+d+w}" y="${d+5}" width="${d}" height="${h}" class="cut"/>
    <line x1="${5+flap+d+w}" y1="${d+5}" x2="${5+flap+d+w}" y2="${h+d+5}" class="fold"/>

    <!-- 右翻盖 -->
    <path d="M ${5+flap+d+w+d} ${d+5}
             L ${5+flap+d+w+d+flap} ${d*0.3+5}
             L ${5+flap+d+w+d+flap} ${h+d-d*0.3+5}
             L ${5+flap+d+w+d} ${h+d+5}" class="cut"/>

    <!-- 顶部翻盖 -->
    <rect x="${5+flap}" y="5" width="${d+w+d}" height="${d}" class="cut"/>
    <line x1="${5+flap}" y1="${d+5}" x2="${5+flap+d+w+d}" y2="${d+5}" class="fold"/>

    <text x="${5+flap+d+w/2}" y="${d+h+5+4}" text-anchor="middle" class="label">飞机盒 ${w}×${h}×${d}mm</text>
  </svg>`;
}

// 屋顶盒
function generateGableBox(w: number, h: number, d: number): string {
  const roof = w * 0.5;
  const totalW = d + w + d + 10;
  const totalH = roof + h + d * 0.4 + 10;

  return `<svg xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 ${totalW} ${totalH}"
    width="${totalW}mm" height="${totalH}mm">
    <style>
      .cut { fill:none; stroke:#000; stroke-width:0.3; }
      .fold { fill:none; stroke:#000; stroke-width:0.3; stroke-dasharray:4,2; }
      .label { font-size:3px; fill:#888; font-family:Arial; }
    </style>

    <!-- 左侧面 -->
    <rect x="5" y="${roof+5}" width="${d}" height="${h}" class="cut"/>

    <!-- 正面 -->
    <rect x="${5+d}" y="${roof+5}" width="${w}" height="${h}" class="cut"/>
    <line x1="${5+d}" y1="${roof+5}" x2="${5+d}" y2="${roof+h+5}" class="fold"/>

    <!-- 右侧面 -->
    <rect x="${5+d+w}" y="${roof+5}" width="${d}" height="${h}" class="cut"/>
    <line x1="${5+d+w}" y1="${roof+5}" x2="${5+d+w}" y2="${roof+h+5}" class="fold"/>

    <!-- 屋顶 -->
    <path d="M 5 ${roof+5} L ${5+d+w/2} 5 L ${5+d+w+d} ${roof+5}" class="cut"/>
    <line x1="5" y1="${roof+5}" x2="${5+d+w+d}" y2="${roof+5}" class="fold"/>

    <!-- 底部 -->
    <rect x="5" y="${roof+h+5}" width="${d+w+d}" height="${d*0.4}" class="cut"/>
    <line x1="5" y1="${roof+h+5}" x2="${5+d+w+d}" y2="${roof+h+5}" class="fold"/>

    <text x="${5+d+w/2}" y="${roof+h+d*0.4+5+4}" text-anchor="middle" class="label">屋顶盒 ${w}×${h}×${d}mm</text>
  </svg>`;
}

// 圆管盒
function generateRoundTube(w: number, h: number, d: number): string {
  const radius = w / 2;
  const circumference = Math.PI * w;
  const totalW = circumference + 10;
  const totalH = h + radius * 0.4 * 2 + 10;

  return `<svg xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 ${totalW} ${totalH}"
    width="${totalW}mm" height="${totalH}mm">
    <style>
      .cut { fill:none; stroke:#000; stroke-width:0.3; }
      .fold { fill:none; stroke:#000; stroke-width:0.3; stroke-dasharray:4,2; }
      .label { font-size:3px; fill:#888; font-family:Arial; }
    </style>

    <!-- 筒身 -->
    <rect x="5" y="${radius*0.4+5}" width="${circumference}" height="${h}" class="cut"/>

    <!-- 顶部盖 -->
    <circle cx="${5+circumference/2}" cy="${radius*0.4+5}" r="${radius}" class="cut"/>

    <!-- 底部盖 -->
    <circle cx="${5+circumference/2}" cy="${radius*0.4+h+5}" r="${radius}" class="cut"/>

    <text x="${5+circumference/2}" y="${radius*0.4+h+radius+5+4}" text-anchor="middle" class="label">圆管 ø${w}×${h}mm</text>
  </svg>`;
}

// 六角管盒
function generateHexTube(w: number, h: number, d: number): string {
  const side = w / 2;
  const totalW = side * 6 + 10;
  const totalH = h + side + 10;

  return `<svg xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 ${totalW} ${totalH}"
    width="${totalW}mm" height="${totalH}mm">
    <style>
      .cut { fill:none; stroke:#000; stroke-width:0.3; }
      .fold { fill:none; stroke:#000; stroke-width:0.3; stroke-dasharray:4,2; }
      .label { font-size:3px; fill:#888; font-family:Arial; }
    </style>

    <!-- 六个侧面展开 -->
    ${Array.from({length: 6}, (_, i) =>
      `<rect x="${5 + i * side}" y="${side/2+5}" width="${side}" height="${h}" class="cut"/>
       ${i > 0 ? `<line x1="${5 + i * side}" y1="${side/2+5}" x2="${5 + i * side}" y2="${side/2+h+5}" class="fold"/>` : ''}`
    ).join('\n    ')}

    <!-- 顶部六角形 -->
    <polygon points="${Array.from({length: 6}, (_, i) => {
      const angle = (i * 60 - 90) * Math.PI / 180;
      return `${5 + totalW/2 + side*0.45*Math.cos(angle)},${side/2+5 + side*0.45*Math.sin(angle)}`;
    }).join(' ')}" class="cut"/>

    <text x="${5+totalW/2}" y="${side/2+h+side/2+5+4}" text-anchor="middle" class="label">六角管 ${w}×${h}mm</text>
  </svg>`;
}

// 自立袋
function generateStandUpPouch(w: number, h: number, d: number): string {
  const bottomGusset = d * 0.8;
  const totalW = w + 10;
  const totalH = bottomGusset + h + 10;

  return `<svg xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 ${totalW} ${totalH}"
    width="${totalW}mm" height="${totalH}mm">
    <style>
      .cut { fill:none; stroke:#000; stroke-width:0.3; }
      .fold { fill:none; stroke:#000; stroke-width:0.3; stroke-dasharray:4,2; }
      .label { font-size:3px; fill:#888; font-family:Arial; }
    </style>

    <!-- 袋身轮廓 -->
    <path d="M ${5+w*0.1} ${bottomGusset+5}
             L 5 ${5}
             L ${5+w} ${5}
             L ${5+w-w*0.1} ${bottomGusset+5}
             L ${5+w} ${bottomGusset+h+5}
             L 5 ${bottomGusset+h+5}
             Z" class="cut"/>

    <!-- 底部折叠线 -->
    <line x1="5" y1="${bottomGusset+5}" x2="${5+w}" y2="${bottomGusset+5}" class="fold"/>

    <!-- 拉链位置 -->
    <line x1="${5+w*0.15}" y1="${bottomGusset+12}" x2="${5+w-w*0.15}" y2="${bottomGusset+12}" class="fold"/>

    <text x="${5+w/2}" y="${bottomGusset+h+5+4}" text-anchor="middle" class="label">自立袋 ${w}×${h}mm</text>
  </svg>`;
}

// 三边封袋
function generateFlatPouch(w: number, h: number, d: number): string {
  return `<svg xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 ${w+10} ${h+10}"
    width="${w+10}mm" height="${h+10}mm">
    <style>
      .cut { fill:none; stroke:#000; stroke-width:0.3; }
      .fold { fill:none; stroke:#000; stroke-width:0.3; stroke-dasharray:4,2; }
      .label { font-size:3px; fill:#888; font-family:Arial; }
    </style>

    <rect x="5" y="5" width="${w}" height="${h}" class="cut"/>

    <!-- 顶部封口线 -->
    <line x1="5" y1="${5+h*0.08}" x2="${5+w}" y2="${5+h*0.08}" class="fold"/>

    <text x="${5+w/2}" y="${h+5+4}" text-anchor="middle" class="label">三边封袋 ${w}×${h}mm</text>
  </svg>`;
}

// 风琴袋
function generateGussetBag(w: number, h: number, d: number): string {
  const gusset = d * 0.5;
  const totalW = gusset + w + gusset + 10;
  const totalH = h + 10;

  return `<svg xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 ${totalW} ${totalH}"
    width="${totalW}mm" height="${totalH}mm">
    <style>
      .cut { fill:none; stroke:#000; stroke-width:0.3; }
      .fold { fill:none; stroke:#000; stroke-width:0.3; stroke-dasharray:4,2; }
      .label { font-size:3px; fill:#888; font-family:Arial; }
    </style>

    <!-- 左风琴 -->
    <rect x="5" y="5" width="${gusset}" height="${h}" class="cut"/>

    <!-- 正面 -->
    <rect x="${5+gusset}" y="5" width="${w}" height="${h}" class="cut"/>
    <line x1="${5+gusset}" y1="5" x2="${5+gusset}" y2="${h+5}" class="fold"/>

    <!-- 右风琴 -->
    <rect x="${5+gusset+w}" y="5" width="${gusset}" height="${h}" class="cut"/>
    <line x1="${5+gusset+w}" y1="5" x2="${5+gusset+w}" y2="${h+5}" class="fold"/>

    <text x="${5+gusset+w/2}" y="${h+5+4}" text-anchor="middle" class="label">风琴袋 ${w}×${h}×${d}mm</text>
  </svg>`;
}

// ========== 辅助函数 ==========

// 根据ID获取模板
export function getTemplateById(id: string): BoxTemplate | undefined {
  return BOX_TEMPLATES.find(t => t.id === id);
}

// 获取所有分类
export function getCategories(): string[] {
  return [...new Set(BOX_TEMPLATES.map(t => t.category))];
}

// 根据分类获取模板
export function getTemplatesByCategory(category: string): BoxTemplate[] {
  return BOX_TEMPLATES.filter(t => t.category === category);
}
