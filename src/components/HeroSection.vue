<script setup>
</script>

<template>
  <section class="hero">
    <div class="hero-content">
      <div class="hero-badge">v2.5.0 当前版本</div>
      <h1>从一张照片到<br><span class="highlight">可编辑的 Three.js</span> 模型</h1>
      <p class="hero-desc">将参考图中的物体，以纯代码、程序化的方式重建为可编辑的 Three.js 模型。形状与材质可以逐部件在代码中精修，不需要网格供应商；结果经过质量门控、可直接用于动画，并刻意做到省 token。需要快速带纹理的 GLB 草稿时，也可以选用 Hyper3D 或 Tripo，两者均为可选。</p>
      <div class="hero-actions">
        <a href="#quickstart" class="btn-primary">快速开始</a>
        <a href="https://img2threejs.io/" class="btn-secondary" target="_blank" rel="noopener">在线演示画廊</a>
      </div>
    </div>
    <div class="hero-visual">
      <div class="hero-canvas">
        <div class="hero-canvas-inner">
          <div class="wireframe-cube">
            <div class="face"></div>
            <div class="face"></div>
            <div class="face"></div>
            <div class="face"></div>
            <div class="face"></div>
            <div class="face"></div>
          </div>
        </div>
        <div class="grid-floor"></div>
        <div class="hero-stats">
          <div class="stat-item">
            <span class="stat-value">0</span>
            <span class="stat-label">核心依赖</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">8</span>
            <span class="stat-label">构建阶段</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">~80k</span>
            <span class="stat-label">Token / 物体起</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">TS</span>
            <span class="stat-label">输出格式</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
