<script setup>
</script>

<template>
  <section class="pipeline-section" id="pipeline">
    <div class="pipeline-inner">
      <div class="section-header reveal">
        <span class="section-tag">// 工作原理</span>
        <h2 class="section-title">分阶段雕刻流水线</h2>
        <p class="section-subtitle">脚本负责管控每个阶段；只有 agent 的视觉判断才能批准一个阶段通过。一个阶段只有在前一个被评审并接受后才会解锁。</p>
      </div>
      <div class="pipeline-flow">
        <div class="pipeline-step reveal">
          <div class="step-dot">01</div>
          <div class="step-content">
            <h4>探测与适用性门控</h4>
            <p>分析参考图像的元数据与技术质量，判断这张图到底是不是可行的 3D 目标。有 GLB 时只把它当作测量基准，从不随成品发布。</p>
            <span class="step-tag">probe_image.py / probe_glb.py</span>
          </div>
        </div>
        <div class="pipeline-step reveal">
          <div class="step-dot">02</div>
          <div class="step-content">
            <h4>规格预评估</h4>
            <p>对物体分类、评估复杂度并产出质量契约。需要时可补充遮罩、关键点与相对深度等证据，但它们不会替代真实测量。</p>
            <span class="step-tag">new_pre_spec_assessment.py</span>
          </div>
        </div>
        <div class="pipeline-step reveal">
          <div class="step-dot">03</div>
          <div class="step-content">
            <h4>流水线路由</h4>
            <p>判断主题走武器、角色还是通用轨道。置信度低于 0.82 时直接返回 request-input，而不是猜测主题。</p>
            <span class="step-tag">pipeline_routing.py</span>
          </div>
        </div>
        <div class="pipeline-step reveal">
          <div class="step-dot">04</div>
          <div class="step-content">
            <h4>编写 ObjectSculptSpec</h4>
            <p>基于评估编写完整的部件树、材质、重复系统与插槽规格。每个细节都必须链接到真实部件或材质，复合物体不允许只有一个根。</p>
            <span class="step-tag">new_sculpt_spec.py</span>
          </div>
        </div>
        <div class="pipeline-step reveal">
          <div class="step-dot">05</div>
          <div class="step-content">
            <h4>校验、手性与严格质量门</h4>
            <p>检查规格深度是否匹配物体复杂度，确认左右成对部件是镜像而非旋转复制。过于浅显或手性错误的规格会在代码生成前被打回。</p>
            <span class="step-tag">validate_sculpt_spec.py --strict-quality</span>
          </div>
        </div>
        <div class="pipeline-step reveal">
          <div class="step-dot">06</div>
          <div class="step-content">
            <h4>锁定的构建阶段</h4>
            <p>草图 → 结构 → 形态精修 → 材质 → 表面 → 光照 → 交互 → 优化。代码生成器只输出当前已解锁的阶段，每一步都小且有边界。</p>
            <span class="step-tag">generate_threejs_factory.py</span>
          </div>
        </div>
        <div class="pipeline-step reveal">
          <div class="step-dot">07</div>
          <div class="step-content">
            <h4>几何门控、渲染与评审</h4>
            <p>先在几何上排除秃斑与自交，再由浏览器渲染并截图，打包一张"参考图 vs 渲染图"对比图。确定性评审先行，agent 视觉评分达到阈值方可通过。</p>
            <span class="step-tag">make_comparison_sheet.py</span>
          </div>
        </div>
        <div class="pipeline-step reveal">
          <div class="step-dot">08</div>
          <div class="step-content">
            <h4>自我修正 → 可动画模型</h4>
            <p>每个阶段结束后只选择一种动作：continue、refine-spec、refine-code、request-input 或 stop。角色构建再从组件树派生骨架并绑定共享 Skeleton，得到可直接动画的 Three.js 模型。</p>
            <span class="step-tag">state.py / next.py</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
