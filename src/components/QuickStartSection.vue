<script setup>
</script>

<template>
  <section class="section quickstart-section" id="quickstart">
    <div class="section-header reveal">
      <span class="section-tag">// 快速开始</span>
      <h2 class="section-title">三步启动</h2>
      <p class="section-subtitle">需要 Node.js ≥ 18、Git 与 Python ≥ 3.10，以及 Claude Code、Codex、OpenCode 或 Hermes 之一。安装器支持 macOS 与 Linux。</p>
    </div>
    <div class="qs-steps">
      <div class="qs-step reveal">
        <span class="qs-step-num">1</span>
        <h4>安装基础 skill</h4>
        <p>把仓库克隆到你的 skills 目录下，或把安装文档里的提示词交给 agent 代劳。安装完成后重启 agent。</p>
        <div class="code-block">
          <span class="cmd">git clone</span> https://github.com/img2threejs/img2threejs.git <span class="flag">~/.claude/skills/img2threejs</span>
        </div>
      </div>
      <div class="qs-step reveal">
        <span class="qs-step-num">2</span>
        <h4>安装插件 harness</h4>
        <p>默认选择 character、cs2、interior 与 pixi2d。插件通过独立的 img2 harness（~/.img2）安装，缺失的领域会直接报错。</p>
        <div class="code-block">
          <span class="cmd">img2</span> plugins<br>
          <span class="cmd">img2</span> add character <span class="flag">--yes</span>
        </div>
      </div>
      <div class="qs-step reveal">
        <span class="qs-step-num">3</span>
        <h4>在 agent 中运行重建</h4>
        <p>附上一张物体图像并调用 skill。它会校验图像、撰写评估与规格、逐阶段生成工厂函数，并展示并排对比图。</p>
        <div class="code-block">
          <span class="cmd">/img2threejs</span> <span class="str">Rebuild the object in ./reference.png as a procedural Three.js model. Keep its proportions, silhouette and colours. Follow the quality gates.</span>
        </div>
      </div>
    </div>
  </section>
</template>
