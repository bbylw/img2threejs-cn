<script setup>
</script>

<template>
  <section id="quickstart" class="section">
    <div class="shell">
      <div class="section-head reveal">
        <div class="eyebrow">
          <span class="eyebrow-index">07</span>
          <span>QUICK START</span>
          <span class="eyebrow-rule"></span>
          <span class="eyebrow-meta">MACOS / LINUX</span>
        </div>
        <h2 class="section-title">三条命令，<br />进入工作台</h2>
        <p class="section-lede">
          安装基础 skill，选择领域插件，然后把一张照片交给 agent。它会校验图像、撰写规格、逐阶段生成并在每一步展示对比表。
        </p>
      </div>

      <div class="qs-layout">
        <aside class="qs-panel reveal">
          <p class="mono-note">REQUIREMENTS</p>
          <ul class="req-list">
            <li><span>Node.js</span><b>≥ 18</b></li>
            <li><span>Git</span><b>任意版本</b></li>
            <li><span>Python</span><b>≥ 3.10</b></li>
            <li><span>Host</span><b>Claude Code / Codex / OpenCode / Hermes</b></li>
          </ul>
          <p class="qs-note">
            核心脚本只需要 Python 标准库。安装 skill 后重启 agent；安装器支持 macOS 与 Linux。
          </p>
        </aside>

        <ol class="qs-steps">
          <li class="qs-step reveal">
            <div class="qs-step-head">
              <span class="qs-num">01</span>
              <h3>安装基础 skill</h3>
            </div>
            <p>克隆到 skills 目录，或把安装文档里的提示词交给 agent 代劳。</p>
            <div class="code-window">
              <div class="code-bar"><i></i><i></i><i></i><span>terminal</span></div>
              <pre><code><span class="cmd">git clone</span> https://github.com/img2threejs/img2threejs.git <span class="flag">~/.claude/skills/img2threejs</span></code></pre>
            </div>
          </li>

          <li class="qs-step reveal">
            <div class="qs-step-head">
              <span class="qs-num">02</span>
              <h3>选择插件领域</h3>
            </div>
            <p>默认包含 character、cs2、interior 与 pixi2d；动画角色、环境等通过独立 harness 安装。</p>
            <div class="code-window">
              <div class="code-bar"><i></i><i></i><i></i><span>terminal</span></div>
              <pre><code><span class="cmd">img2</span> plugins
<span class="cmd">img2</span> add character <span class="flag">--yes</span></code></pre>
            </div>
          </li>

          <li class="qs-step reveal">
            <div class="qs-step-head">
              <span class="qs-num">03</span>
              <h3>在 agent 中运行</h3>
            </div>
            <p>附上一张有权使用的物体照片，然后给出目标与约束。</p>
            <div class="code-window">
              <div class="code-bar"><i></i><i></i><i></i><span>agent prompt</span></div>
              <pre><code><span class="cmd">/img2threejs</span> <span class="str">Rebuild the object in ./reference.png as a procedural Three.js model. Keep its proportions, silhouette and colours. Follow the quality gates.</span></code></pre>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
