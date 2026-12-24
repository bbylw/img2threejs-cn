<script setup>
const rows = [
  { label: '确定性脚本（探测 / 评估 / 规格 / 校验 / 生成 / 状态）', value: '~2k–5k', tone: 'jade' },
  { label: '读取参考图像', value: '<1k', tone: 'blue' },
  { label: '评估 + 细节清单 + 规格 JSON', value: '~15k–25k', tone: 'amber' },
  { label: '编写与编辑 Three.js 工厂', value: '~20k–45k', tone: 'accent' },
  { label: '渲染与评审循环（5–8 轮）', value: '~30k–70k', tone: 'ink' },
]

const budget = [
  { width: 3, tone: 'jade', label: '脚本' },
  { width: 2, tone: 'blue', label: '图像' },
  { width: 15, tone: 'amber', label: '规格' },
  { width: 28, tone: 'accent', label: '工厂' },
  { width: 52, tone: 'ink', label: '评审' },
]
</script>

<template>
  <section id="cost" class="section">
    <div class="shell">
      <div class="section-head reveal">
        <div class="eyebrow">
          <span class="eyebrow-index">05</span>
          <span>TOKEN ECONOMY</span>
          <span class="eyebrow-rule"></span>
          <span class="eyebrow-meta">JUDGMENT ONLY</span>
        </div>
        <h2 class="section-title">昂贵的上下文，<br />只留给判断</h2>
        <p class="section-lede">
          校验、门控、细节计数、对比表打包与流水线状态都由子进程完成，接近零 token。模型只做两件事：看一张对比表，决定通过还是不通过。
        </p>
      </div>

      <div class="cost-layout">
        <div class="cost-summary reveal">
          <p class="mono-note">ONE OBJECT / TOTAL</p>
          <p class="cost-total">~80k<span>–</span>180k</p>
          <p class="cost-total-label">模型 token，从简单少循环到复杂多循环</p>

          <div class="budget-bar" aria-hidden="true">
            <span
              v-for="segment in budget"
              :key="segment.label"
              :class="`tone-${segment.tone}`"
              :style="{ width: `${segment.width}%` }"
            ></span>
          </div>
          <ul class="budget-legend">
            <li v-for="segment in budget" :key="segment.label">
              <i :class="`tone-${segment.tone}`"></i>
              {{ segment.label }}
            </li>
          </ul>
          <p class="cost-caveat">柱状为示意占比，非精确统计。</p>
        </div>

        <dl class="cost-rows reveal">
          <div v-for="row in rows" :key="row.label" class="cost-row">
            <dt>{{ row.label }}</dt>
            <dd :class="`tone-${row.tone}`">{{ row.value }}</dd>
          </div>
          <div class="cost-row cost-row-total">
            <dt>单个物体总计</dt>
            <dd>~80k–180k</dd>
          </div>
        </dl>
      </div>

      <div class="cost-cards">
        <article class="cost-card reveal">
          <p class="cost-figure">~5k–12k</p>
          <h3>单次渲染与评审循环</h3>
          <p>截图接近 0，对比表打包接近 0，视觉检查与评审说明占主要部分。</p>
        </article>
        <article class="cost-card reveal">
          <p class="cost-figure">~150k–350k</p>
          <h3>角色重建</h3>
          <p>更多评审循环，加上关键点、投影与绑定门控。测地线蒙皮与绑定检查都会增加步骤。</p>
        </article>
        <article class="cost-card reveal">
          <p class="cost-figure">~10k–20k</p>
          <h3>每道门节省的成本</h3>
          <p>一次被拦下的错误渲染，就省下约一个完整循环；规格越完整，后续越省。</p>
        </article>
      </div>
    </div>
  </section>
</template>
