export default function Home() {
  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a' }}>

      {/* 导航栏 */}
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px 40px',
        borderBottom: '1px solid #1a1a1a'
      }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-1px' }}>
          PackCraft
        </div>
        <a href="/editor" style={{
          padding: '10px 24px',
          background: '#f59e0b',
          color: '#000',
          borderRadius: '10px',
          textDecoration: 'none',
          fontWeight: 600,
          fontSize: '0.9rem'
        }}>
          开始设计
        </a>
      </nav>

      {/* 英雄区 */}
      <section style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '80vh',
        textAlign: 'center',
        padding: '0 20px'
      }}>
        <div style={{
          display: 'inline-block',
          padding: '6px 16px',
          background: '#1a1a1a',
          borderRadius: '20px',
          fontSize: '0.85rem',
          color: '#999',
          marginBottom: '32px',
          border: '1px solid #2a2a2a'
        }}>
          <span style={{
            display: 'inline-block',
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: '#f59e0b',
            marginRight: 8,
            animation: 'pulse 2s infinite'
          }}></span>
          AI驱动 · 10秒出图 · 印刷级输出
        </div>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 6vw, 5rem)',
          fontWeight: 800,
          lineHeight: 1.1,
          marginBottom: '24px',
          letterSpacing: '-2px'
        }}>
          一句话<br />
          <span style={{ color: '#f59e0b' }}>生成包装设计</span>
        </h1>

        <p style={{
          fontSize: '1.2rem',
          color: '#777',
          maxWidth: '500px',
          lineHeight: 1.8,
          marginBottom: '40px'
        }}>
          描述你的产品，AI即刻生成专业包装方案。<br />
          实时3D预览，一键导出印刷文件。
        </p>

        <div style={{ display: 'flex', gap: '16px' }}>
          <a href="/editor" style={{
            padding: '16px 40px',
            background: '#f59e0b',
            color: '#000',
            borderRadius: '14px',
            textDecoration: 'none',
            fontWeight: 700,
            fontSize: '1.1rem'
          }}>
            免费开始设计 →
          </a>
          <a href="#features" style={{
            padding: '16px 40px',
            border: '1px solid #333',
            color: '#ccc',
            borderRadius: '14px',
            textDecoration: 'none',
            fontWeight: 600,
            fontSize: '1.1rem'
          }}>
            了解更多
          </a>
        </div>

        <p style={{ marginTop: '16px', fontSize: '0.8rem', color: '#555' }}>
          无需注册 · 免费体验 · 10秒生成
        </p>
      </section>

      {/* 功能区 */}
      <section id="features" style={{
        padding: '80px 40px',
        maxWidth: '1000px',
        margin: '0 auto'
      }}>
        <h2 style={{
          fontSize: '2.2rem',
          fontWeight: 700,
          textAlign: 'center',
          marginBottom: '60px'
        }}>
          为什么选择 PackCraft
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px'
        }}>
          {[
            { icon: '⚡', title: '10秒生成', desc: '输入描述，AI即刻输出4套专业方案' },
            { icon: '🎯', title: '3D实时预览', desc: '材质、光照、角度，所见即所得' },
            { icon: '🖨️', title: '印刷就绪', desc: '自动生成刀版线和PDF文件，直接送印厂' },
            { icon: '🎨', title: '无限风格', desc: '国潮、极简、赛博朋克等7大风格引擎' },
            { icon: '📐', title: '精确尺寸', desc: '支持自定义尺寸，覆盖市面所有盒型' },
            { icon: '💰', title: '省时省钱', desc: '替代万元设计师，低成本搞定包装' }
          ].map((feature) => (
            <div key={feature.title} style={{
              padding: '28px',
              background: '#111',
              borderRadius: '16px',
              border: '1px solid #1a1a1a'
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{feature.icon}</div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '8px' }}>
                {feature.title}
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#888', lineHeight: 1.6 }}>
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 底部 */}
      <footer style={{
        padding: '40px',
        borderTop: '1px solid #1a1a1a',
        textAlign: 'center',
        color: '#555',
        fontSize: '0.85rem'
      }}>
        PackCraft © 2025
      </footer>

      {/* 动画样式 */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}
