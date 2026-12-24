<script setup>
const gates = [
  {
    id: 'G1',
    label: 'HARD / GEOMETRY',
    title: '几何先说话',
    body: '任何能在点上测量的错误，都在浏览器打开之前被拦下。',
    checks: ['秃斑与头皮暴露', '自交与穿透', '手性镜像', '连接与锚点', 'UV / 材质绑定'],
  },
  {
    id: 'G2',
    label: 'HARD / SPEC',
    title: '规格足够深才生成',
    body: '严格质量门检查部件树、细节清单与质量契约，浅显的规格不会进入代码生成。',
    checks: ['部件覆盖', '细节映射', '复合根检查', '来源与置信度', '领域预检'],
  },
  {
    id: 'G3',
    label: 'JUDGED / VISION',
    title: '一张对比表，一次判断',
    body: '每轮评审只看一张参考图与渲染图的并排对比，确定性信号先行，视觉评分随后。',
    checks: ['轮廓 IoU', '内部差异带', '区域置信度', '材质对比', '显式不确定性'],
  },
]
</script>

<template>
  <section id="gates" class="section">
    <div class="shell">
      <div class="section-head reveal">
        <div class="eyebrow">
          <span class="eyebrow-index">03</span>
          <span>QUALITY GATES</span>
          <span class="eyebrow-rule"></span>
          <span class="eyebrow-meta">FAIL CLOSED</span>
        </div>
        <h2 class="section-title">好模型不是渲染出来的，<br />是<span class="title-accent">被门控筛出来</span>的</h2>
        <p class="section-lede">
          质量不是一句形容词，而是一串可执行的检查。门控的顺序比清单本身更重要：能在几何上判定的，绝不拖到像素阶段。
        </p>
      </div>

      <div class="gates-panel reveal">
        <div class="gate-chain" aria-hidden="true">
          <span>SPEC</span>
          <i></i>
          <span>GEOMETRY</span>
          <i></i>
          <span>RENDER</span>
          <i></i>
          <span>VISION</span>
          <i></i>
          <span>RIG</span>
        </div>

        <div class="gates-grid">
          <article v-for="gate in gates" :key="gate.id" class="gate-card">
            <div class="gate-head">
              <span class="gate-id">{{ gate.id }}</span>
              <span class="gate-label">{{ gate.label }}</span>
            </div>
            <h3>{{ gate.title }}</h3>
            <p>{{ gate.body }}</p>
            <ul class="gate-checks">
              <li v-for="check in gate.checks" :key="check">{{ check }}</li>
            </ul>
          </article>
        </div>

        <p class="gate-note">
          拒绝是有效结果：路由不确定时返回 request-input，几何不成立时停止，无法执行的检查保持 unmeasured，而不是伪造置信度。
        </p>
      </div>
    </div>
  </section>
</template>
