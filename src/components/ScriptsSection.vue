<script setup>
const groups = [
  {
    label: 'INTAKE',
    note: '读取与拆解',
    items: [
      { path: 'probe_image.py', desc: '图像元数据与明显的技术问题，不做视觉判断' },
      { path: 'probe_glb.py', desc: 'GLB 来源、边界、场景清单与语义就绪评估' },
      { path: 'build_detail_inventory.py', desc: '切分参考区域，搭建细节清单' },
    ],
  },
  {
    label: 'SPEC',
    note: '分类与规格',
    items: [
      { path: 'new_pre_spec_assessment.py', desc: '分类、复杂度评分与质量契约' },
      { path: 'new_sculpt_spec.py', desc: '编写部件树、材质、插槽与重复系统' },
      { path: 'validate_sculpt_spec.py', desc: '校验深度与手性，--strict-quality 拦截浅显规格' },
    ],
  },
  {
    label: 'BUILD',
    note: '锁定阶段',
    items: [
      { path: 'orchestrate_passes.py', desc: '阶段状态：状态、检查、同步' },
      { path: 'generate_threejs_factory.py', desc: '只生成当前已解锁阶段的 Group 工厂' },
      { path: 'visual_hull.py', desc: '多视角剪影求交，生成有界且焊接的体素网格' },
    ],
  },
  {
    label: 'REVIEW',
    note: '对比与验收',
    items: [
      { path: 'make_comparison_sheet.py', desc: '打包一张参考图与渲染图的对比表' },
      { path: 'append_review.py', desc: '记录每阶段的评分、决策与证据' },
      { path: 'material_region_analysis.py', desc: '裁剪准入、PBR 提取与材质参考解析' },
    ],
  },
]
</script>

<template>
  <section id="scripts" class="section">
    <div class="shell">
      <div class="section-head reveal">
        <div class="eyebrow">
          <span class="eyebrow-index">08</span>
          <span>SCRIPTS</span>
          <span class="eyebrow-rule"></span>
          <span class="eyebrow-meta">STDLIB CORE</span>
        </div>
        <h2 class="section-title">确定性脚本，<br />零依赖核心</h2>
        <p class="section-lede">
          每个脚本只做一件可验证的事：读取、校验、生成、打包或记录。它们从不给视觉打分，也不替模型做判断。
        </p>
      </div>

      <div class="script-groups">
        <section v-for="group in groups" :key="group.label" class="script-group reveal">
          <div class="script-group-head">
            <h3>{{ group.label }}</h3>
            <span>{{ group.note }}</span>
          </div>
          <ul>
            <li v-for="item in group.items" :key="item.path">
              <code class="script-path">{{ item.path }}</code>
              <span class="script-desc">{{ item.desc }}</span>
            </li>
          </ul>
        </section>
      </div>

      <p class="scripts-foot reveal">
        状态与恢复由 state.py / next.py 提供。全部参数、阈值与测量依据见 grimoire/scripts.md。
      </p>
    </div>
  </section>
</template>
