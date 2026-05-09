'use client';

import { useState, useEffect, useCallback } from 'react';

// 盒型定义
const BOX_TYPES = [
  { id: 'abox', name: 'ABox 简单盒', nameEn: 'ABox', category: '基础盒型', desc: '最简单的盒子，四面+顶底', icon: '📦', defaults: { x: 80, y: 120, h: 40 } },
  { id: 'universalbox', name: 'UniversalBox 通用盒', nameEn: 'UniversalBox', category: '基础盒型', desc: '多种盖型可选的通用盒子', icon: '📦', defaults: { x: 100, y: 150, h: 50 } },
  { id: 'paperbox', name: 'PaperBox 纸盒', nameEn: 'PaperBox', category: '基础盒型', desc: '纸盒带盖，适合轻量产品', icon: '📦', defaults: { x: 80, y: 120, h: 40 } },
  { id: 'closedbox', name: 'ClosedBox 全封闭盒', nameEn: 'ClosedBox', category: '基础盒型', desc: '完全封闭的盒子', icon: '📦', defaults: { x: 80, y: 120, h: 40 } },
  { id: 'slidinglidbox', name: 'SlidingLidBox 滑盖盒', nameEn: 'SlidingLidBox', category: '滑盖盒', desc: '带滑动盖子的盒子', icon: '🎁', defaults: { x: 100, y: 150, h: 60 } },
  { id: 'roundedbox', name: 'RoundedBox 圆角盒', nameEn: 'RoundedBox', category: '特色盒型', desc: '垂直边角圆化的盒子', icon: '🎁', defaults: { x: 80, y: 80, h: 40 } },
  { id: 'hingebox', name: 'HingeBox 铰链盒', nameEn: 'HingeBox', category: '特色盒型', desc: '带铰链盖子的盒子', icon: '🎁', defaults: { x: 80, y: 120, h: 40 } },
  { id: 'displaycase', name: 'DisplayCase 展示盒', nameEn: 'DisplayCase', category: '特色盒型', desc: '透明亚克力展示盒', icon: '🎁', defaults: { x: 80, y: 120, h: 40 } },
  { id: 'electronicbox', name: 'ElectronicsBox 电子盒', nameEn: 'ElectronicsBox', category: '工业盒型', desc: '带螺丝孔的电子元件盒', icon: '🔧', defaults: { x: 100, y: 80, h: 30 } },
  { id: 'crate', name: 'Crate 板条箱', nameEn: 'Crate', category: '工业盒型', desc: '带把手的板条箱，可堆叠', icon: '🔧', defaults: { x: 200, y: 150, h: 100 } },
  { id: 'dicebox', name: 'DiceBox 骰子盒', nameEn: 'DiceBox', category: '特色盒型', desc: '带集成铰链的骰子收纳盒', icon: '🎲', defaults: { x: 60, y: 60, h: 30 } },
  { id: 'openbox', name: 'OpenBox 开口盒', nameEn: 'OpenBox', category: '基础盒型', desc: '顶部和前面开口的盒子', icon: '📦', defaults: { x: 100, y: 100, h: 50 } },
  { id: 'magazinefile', name: 'MagazineFile 文件架', nameEn: 'MagazineFile', category: '办公用品', desc: '开放式杂志文件架', icon: '📁', defaults: { x: 100, y: 250, h: 80 } },
];

export default function Editor() {
  const [step, setStep] = useState(1);
  const [selectedBox, setSelectedBox] = useState<typeof BOX_TYPES[0] | null>(null);
  const [params, setParams] = useState({ x: 80, y: 120, h: 40 });
  const [svgContent, setSvgContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [productName, setProductName] = useState('');
  const [lastRequest, setLastRequest] = useState(0);

  const categories = [...new Set(BOX_TYPES.map(b => b.category))];

  // 选中盒型
  const handleSelect = (box: typeof BOX_TYPES[0]) => {
    setSelectedBox(box);
    setParams(box.defaults);
    setStep(2);
  };

  // 实时生成刀版线（防抖）
  const generateSVG = useCallback(async (p: { x: number; y: number; h: number }, genId: string) => {
    const now = Date.now();
    if (now - lastRequest < 300) return; // 300ms防抖
    setLastRequest(now);
    setLoading(true);

    try {
      const res = await fetch('http://127.0.0.1:5000/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          generator: genId,
          x: p.x,
          y: p.y,
          h: p.h,
        }),
      });
      const data = await res.json();
      if (data.success && data.svg) {
        // 给SVG加美化：背景网格 + 颜色
        let styled = data.svg;
        // 在第一个>后面插入背景网格
        const grid = '<defs><pattern id="mmg" width="3.543" height="3.543" patternUnits="userSpaceOnUse"><path d="M 3.543 0 L 0 0 0 3.543" fill="none" stroke="#f0f0f0" stroke-width="0.06"/></pattern><pattern id="cmg" width="35.43" height="35.43" patternUnits="userSpaceOnUse"><path d="M 35.43 0 L 0 0 0 35.43" fill="none" stroke="#e0e0e0" stroke-width="0.12"/></pattern></defs><rect width="100%" height="100%" fill="#fafafa"/><rect width="100%" height="100%" fill="url(#cmg)"/><rect width="100%" height="100%" fill="url(#mmg)"/>';
        styled = styled.replace('>', '>' + grid, 1);
        // 把黑色线条改清晰
        styled = styled.replace(/stroke="black"/g, 'stroke="#222"');
        styled = styled.replace(/stroke-width="0.5"/g, 'stroke-width="0.4"');
        setSvgContent(styled);
      }
    } catch (err) {
      console.error('生成失败:', err);
    }
    setLoading(false);
  }, [lastRequest]);

  // 参数变化时自动重新生成
  useEffect(() => {
    if (selectedBox && step === 2) {
      const timer = setTimeout(() => {
        generateSVG(params, selectedBox.id);
      }, 500); // 500ms延迟，避免拖动滑块时太频繁
      return () => clearTimeout(timer);
    }
  }, [params, selectedBox, step, generateSVG]);

  // 初始生成
  useEffect(() => {
    if (selectedBox && step === 2 && !svgContent) {
      generateSVG(params, selectedBox.id);
    }
  }, [selectedBox, step]);

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5', color: '#1a1a1a', fontFamily: "'Inter', 'PingFang SC', system-ui, sans-serif" }}>

      {/* 导航栏 */}
      <nav style={{ height: 52, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', background: '#fff', borderBottom: '1px solid #e5e5e5' }}>
        <a href="/" style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1a1a1a', textDecoration: 'none', letterSpacing: '-1px' }}>PackCraft</a>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {['选盒型', '调参数'].map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 24, height: 24, borderRadius: '50%', background: step >= i + 1 ? '#f59e0b' : '#e0e0e0', color: step >= i + 1 ? '#000' : '#999', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 700 }}>{i + 1}</div>
              <span style={{ fontSize: '0.8rem', color: step === i + 1 ? '#f59e0b' : '#888', fontWeight: step === i + 1 ? 600 : 400 }}>{s}</span>
              {i < 1 && <div style={{ width: 24, height: 1, background: step > i + 1 ? '#f59e0b' : '#e0e0e0' }} />}
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button style={{ padding: '7px 18px', background: '#fff', border: '1px solid #ddd', borderRadius: 8, color: '#666', fontSize: '0.85rem', cursor: 'pointer' }}>保存草稿</button>
          {step >= 2 && <button style={{ padding: '7px 18px', background: '#f59e0b', border: 'none', borderRadius: 8, color: '#000', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' }}>导出</button>}
        </div>
      </nav>

      {/* ===== 步骤1：选盒型 ===== */}
      {step === 1 && (
        <div style={{ maxWidth: 960, margin: '0 auto', padding: '32px 24px' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: 6 }}>选择包装盒型</h2>
          <p style={{ color: '#888', marginBottom: 28, fontSize: '0.9rem' }}>基于 boxes.py 开源引擎，100+ 种工业标准参数化盒型</p>
          {categories.map(cat => (
            <div key={cat} style={{ marginBottom: 28 }}>
              <h3 style={{ fontSize: '0.9rem', color: '#888', marginBottom: 12, paddingBottom: 6, borderBottom: '1px solid #eee' }}>{cat}</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 10 }}>
                {BOX_TYPES.filter(b => b.category === cat).map(box => (
                  <button key={box.id} onClick={() => handleSelect(box)} style={{ padding: '16px', background: '#fff', border: '1px solid #e5e5e5', borderRadius: 12, color: '#1a1a1a', cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#f59e0b'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(245,158,11,0.15)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = '#e5e5e5'; e.currentTarget.style.boxShadow = 'none'; }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                      <span style={{ fontSize: '1.3rem' }}>{box.icon}</span>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{box.name}</div>
                        <div style={{ fontSize: '0.7rem', color: '#aaa', fontFamily: 'monospace' }}>{box.nameEn}</div>
                      </div>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: '#888' }}>{box.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ===== 步骤2：调参数 + 实时预览 ===== */}
      {step === 2 && selectedBox && (
        <div style={{ display: 'flex', height: 'calc(100vh - 52px)' }}>

          {/* 左侧参数面板 */}
          <aside style={{ width: 340, minWidth: 340, borderRight: '1px solid #e5e5e5', padding: '20px', overflowY: 'auto', background: '#fff' }}>
            <button onClick={() => { setStep(1); setSelectedBox(null); setSvgContent(''); }} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', fontSize: '0.85rem', marginBottom: 12 }}>← 返回选择盒型</button>

            <div style={{ padding: '12px 14px', background: '#f8f8f8', borderRadius: 10, marginBottom: 16, border: '1px solid #eee' }}>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{selectedBox.icon} {selectedBox.name}</div>
              <div style={{ fontSize: '0.7rem', color: '#aaa', fontFamily: 'monospace', marginTop: 2 }}>{selectedBox.nameEn}</div>
            </div>

            <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: 6 }}>产品名称</label>
            <input value={productName} onChange={e => setProductName(e.target.value)} placeholder="例：有机抹茶粉" style={{ width: '100%', padding: '10px 14px', background: '#fff', border: '1px solid #ddd', borderRadius: 8, color: '#1a1a1a', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box', marginBottom: 16 }} />

            <div style={{ borderTop: '1px solid #eee', paddingTop: 16 }}>
              <h4 style={{ fontSize: '0.85rem', color: '#555', marginBottom: 14, fontWeight: 600 }}>尺寸参数 (mm)</h4>

              {[
                { key: 'x', label: '长 (X)', min: 20, max: 500 },
                { key: 'y', label: '宽 (Y)', min: 20, max: 500 },
                { key: 'h', label: '高 (H)', min: 10, max: 300 },
              ].map(param => (
                <div key={param.key} style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <label style={{ fontSize: '0.8rem', color: '#666' }}>{param.label}</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <input
                        type="number"
                        value={params[param.key as keyof typeof params]}
                        onChange={e => {
                          const val = Math.max(param.min, Math.min(param.max, Number(e.target.value)));
                          setParams(prev => ({ ...prev, [param.key]: val }));
                        }}
                        style={{ width: 64, padding: '4px 6px', background: '#f8f8f8', border: '1px solid #e0e0e0', borderRadius: 6, color: '#1a1a1a', fontSize: '0.85rem', textAlign: 'right', outline: 'none', boxSizing: 'border-box' }}
                      />
                      <span style={{ fontSize: '0.75rem', color: '#aaa', width: 24 }}>mm</span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min={param.min}
                    max={param.max}
                    step={1}
                    value={params[param.key as keyof typeof params]}
                    onChange={e => setParams(prev => ({ ...prev, [param.key]: Number(e.target.value) }))}
                    style={{ width: '100%', accentColor: '#f59e0b', cursor: 'pointer' }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: '#ccc', marginTop: 2 }}>
                    <span>{param.min}mm</span>
                    <span>{param.max}mm</span>
                  </div>
                </div>
              ))}
            </div>

            {/* 快捷尺寸 */}
            <div style={{ borderTop: '1px solid #eee', paddingTop: 16 }}>
              <h4 style={{ fontSize: '0.85rem', color: '#555', marginBottom: 10, fontWeight: 600 }}>常用尺寸</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {[
                  { label: '小号', x: 60, y: 80, h: 30 },
                  { label: '中号', x: 100, y: 150, h: 50 },
                  { label: '大号', x: 200, y: 250, h: 80 },
                  { label: '特大', x: 300, y: 400, h: 120 },
                ].map(preset => (
                  <button key={preset.label} onClick={() => setParams(preset)} style={{ padding: '6px 12px', background: '#f8f8f8', border: '1px solid #e0e0e0', borderRadius: 6, color: '#666', fontSize: '0.75rem', cursor: 'pointer' }}>
                    {preset.label} ({preset.x}×{preset.y}×{preset.h})
                  </button>
                ))}
              </div>
            </div>

            {/* 导出 */}
            <div style={{ borderTop: '1px solid #eee', paddingTop: 16, marginTop: 16 }}>
              <button style={{ width: '100%', padding: '12px', background: '#f59e0b', border: 'none', borderRadius: 10, color: '#000', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer', marginBottom: 8 }}>📥 导出刀版SVG</button>
              <button style={{ width: '100%', padding: '12px', background: '#fff', border: '1px solid #ddd', borderRadius: 10, color: '#333', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer' }}>📄 导出印刷PDF</button>
            </div>
          </aside>

          {/* 右侧：刀版线实时预览 */}
          <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px', background: '#f0f0f0' }}>
            <div style={{ display: 'flex', gap: 8, marginBottom: 12, alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: '#888', marginRight: 8 }}>boxes.py 引擎 · 实时生成</span>
              {loading && <span style={{ fontSize: '0.8rem', color: '#f59e0b' }}>⏳ 生成中...</span>}
              <div style={{ flex: 1 }} />
              <span style={{ fontSize: '0.75rem', color: '#aaa' }}>
                {selectedBox.nameEn} · {params.x}×{params.y}×{params.h}mm
                {productName && ` · ${productName}`}
              </span>
            </div>

            <div style={{
              background: '#fff', borderRadius: 12, padding: 16,
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              maxWidth: '100%', maxHeight: 'calc(100vh - 160px)',
              overflow: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center',
              minHeight: 400,
            }}>
              {svgContent ? (
                <div
                  style={{ maxWidth: '100%', maxHeight: 'calc(100vh - 200px)' }}
                  dangerouslySetInnerHTML={{ __html: svgContent }}
                />
              ) : (
                <div style={{ color: '#ccc', textAlign: 'center' }}>
                  <p style={{ fontSize: '2rem', marginBottom: 8 }}>⏳</p>
                  <p>正在连接 boxes.py 引擎...</p>
                </div>
              )}
            </div>

            <div style={{ marginTop: 12, display: 'flex', gap: 16, fontSize: '0.75rem', color: '#aaa' }}>
              <span>实线 = 切割线</span>
              <span>虚线 = 折叠线</span>
              <span>凹凸 = 锁扣/插舌</span>
              <span>齿状 = 防尘翼</span>
            </div>
          </main>
        </div>
      )}

      <style>{`
        input[type="range"] { height: 6px; border-radius: 3px; }
        input[type="range"]::-webkit-slider-thumb { width: 16px; height: 16px; border-radius: 50%; background: #f59e0b; cursor: pointer; }
      `}</style>
    </div>
  );
}
