<script setup>
const steps = [
  {
    n: '01',
    title: '探测与适用性门控',
    body: '读取图像元数据与明显的技术问题，判断它是不是可行的 3D 目标。有 GLB 时只把它当作测量基准，绝不随成品发布。',
    tag: 'probe_image.py / probe_glb.py',
  },
  {
    n: '02',
    title: '规格预评估',
    body: '对物体分类、评估复杂度并产出质量契约。遮罩、关键点与相对深度只作为补充证据，不替代真实测量。',
    tag: 'new_pre_spec_assessment.py',
  },
  {
    n: '03',
    title: '流水线路由',
    body: '判断主题走武器、角色还是通用轨道。置信度低于 0.82 时直接返回 request-input，而不是猜测。',
    tag: 'pipeline_routing.py',
  },
  {
    n: '04',
    title: '编写 ObjectSculptSpec',
    body: '写出完整的部件树、材质、重复系统与插槽。每个细节都链接到真实部件，复合物体不允许只有一个根。',
    tag: 'new_sculpt_spec.py',
  },
  {
    n: '05',
    title: '校验、手性与严格质量门',
    body: '检查规格深度是否匹配复杂度，确认左右成对部件是镜像而非旋转复制。浅显或手性错误的规格在代码生成前被打回。',
    tag: 'validate_sculpt_spec.py --strict-quality',
  },
  {
    n: '06',
    title: '锁定的构建阶段',
    body: '代码生成器只输出当前已解锁的阶段。每一步都小且有边界，模型不需要反复重读整个资产。',
    tag: 'generate_threejs_factory.py',
  },
  {
    n: '07',
    title: '几何门控、渲染与评审',
    body: '先在几何上排除秃斑与自交，再渲染、截图并打包一张参考图与渲染图的对比表。确定性评审先行，agent 视觉评分达到阈值才通过。',
    tag: 'make_comparison_sheet.py',
  },
  {
    n: '08',
    title: '自我修正与绑定',
    body: '每个阶段只选择一种动作：continue、refine-spec、refine-code、request-input 或 stop。角色构建再派生骨架并绑定共享 Skeleton。',
    tag: 'state.py / next.py',
  },
]

const passes = ['blockout', 'structural', 'form', 'material', 'surface', 'lighting', 'interaction', 'optimization']
</script>

<template>
  <section id="pipeline" class="section section-tint">
    <div class="shell">
      <div class="section-head reveal">
        <div class="eyebrow">
          <span class="eyebrow-index">02</span>
          <span>PIPELINE</span>
          <span class="eyebrow-rule"></span>
          <span class="eyebrow-meta">GATED / RESUMABLE</span>
        </div>
        <h2 class="section-title">八个阶段，<br />每一步都可回退</h2>
        <p class="section-lede">
          脚本负责执行，模型负责判断。阶段只有在前一个被评审并接受后才解锁；可恢复的状态清单让长任务随时接续。
        </p>
      </div>

      <div class="pipeline-layout">
        <aside class="pipeline-intro reveal">
          <p class="mono-note">BUILD PASSES / IN ORDER</p>
          <ul class="pass-rail">
            <li v-for="(pass, index) in passes" :key="pass">
              <span>{{ pass }}</span>
              <i>{{ String(index + 1).padStart(2, '0') }}</i>
            </li>
          </ul>
          <p class="pipeline-note">
            一个阶段被标记为 continue 的条件：真实渲染、对比表、达到阈值的视觉评分，以及每个身份定义性特征都达到各自的阈值。
          </p>
        </aside>

        <ol class="pass-list">
          <li v-for="step in steps" :key="step.n" class="pass reveal">
            <span class="pass-num">{{ step.n }}</span>
            <div class="pass-body">
              <h3>{{ step.title }}</h3>
              <p>{{ step.body }}</p>
              <code>{{ step.tag }}</code>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
