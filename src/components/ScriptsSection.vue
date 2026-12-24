<script setup>
</script>

<template>
  <section class="section" id="scripts">
    <div class="section-header reveal">
      <span class="section-tag">// 脚本一览</span>
      <h2 class="section-title">确定性脚本，核心零依赖</h2>
      <p class="section-subtitle">核心校验脚本是纯 Python 3.10+ 标准库，PNG 读写用 struct 和 zlib 完成。安装器、渲染工具与可选工作流各有自己的依赖清单。脚本负责管控，模型负责判断。</p>
    </div>
    <div class="scripts-grid">
      <div class="script-item reveal">
        <span class="script-path">probe_image.py</span>
        <span class="script-desc">图像元数据与明显的技术问题（非视觉检查）</span>
      </div>
      <div class="script-item reveal">
        <span class="script-path">probe_glb.py</span>
        <span class="script-desc">GLB 来源、边界、场景清单与保守的语义就绪评估</span>
      </div>
      <div class="script-item reveal">
        <span class="script-path">new_pre_spec_assessment.py</span>
        <span class="script-desc">对物体分类、评估复杂度，产出质量契约</span>
      </div>
      <div class="script-item reveal">
        <span class="script-path">new_sculpt_spec.py</span>
        <span class="script-desc">基于评估编写 ObjectSculptSpec</span>
      </div>
      <div class="script-item reveal">
        <span class="script-path">validate_sculpt_spec.py</span>
        <span class="script-desc">校验规格与手性；--strict-quality 挡住浅显规格</span>
      </div>
      <div class="script-item reveal">
        <span class="script-path">material_region_analysis.py</span>
        <span class="script-desc">区域裁剪准入、PBR 提取与材质参考解析</span>
      </div>
      <div class="script-item reveal">
        <span class="script-path">orchestrate_passes.py</span>
        <span class="script-desc">锁定的阶段状态：状态、检查、同步</span>
      </div>
      <div class="script-item reveal">
        <span class="script-path">generate_threejs_factory.py</span>
        <span class="script-desc">为当前已解锁阶段生成 Three.js Group 工厂</span>
      </div>
      <div class="script-item reveal">
        <span class="script-path">make_comparison_sheet.py</span>
        <span class="script-desc">打包"参考图 vs 渲染图"对比图供评审</span>
      </div>
      <div class="script-item reveal">
        <span class="script-path">append_review.py</span>
        <span class="script-desc">记录每个阶段的评分、决策与证据</span>
      </div>
      <div class="script-item reveal">
        <span class="script-path">visual_hull.py</span>
        <span class="script-desc">多视角剪影求交，生成有界且焊接的体素网格</span>
      </div>
      <div class="script-item reveal">
        <span class="script-path">state.py / next.py</span>
        <span class="script-desc">可恢复的有序检查清单与下一步动作报告</span>
      </div>
    </div>
  </section>
</template>
