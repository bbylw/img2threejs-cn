<script setup>
import HeroCanvas from './HeroCanvas.vue'
</script>

<template>
  <section id="top" class="hero">
    <div class="shell hero-grid">
      <div class="hero-copy reveal">
        <p class="hero-kicker">
          <span class="pulse-dot"></span>
          v2.5.0 / PROCEDURAL 3D
        </p>
        <h1 class="hero-title">
          从一张照片，<br />
          雕刻出<br />
          <em>可编辑的模型</em>。
        </h1>
        <p class="hero-lede">
          把参考图里的物体重建为纯代码、程序化的 Three.js。形状与材质逐部件可改，经过渲染前的几何门控与视觉评审，可直接用于动画，并刻意做到省 token。需要快速带纹理的 GLB 草稿时，再选用 Hyper3D 或 Tripo。
        </p>
        <div class="hero-actions">
          <a href="#quickstart" class="btn btn-primary">快速开始</a>
          <a href="https://img2threejs.io/" class="btn" target="_blank" rel="noopener">在线画廊</a>
        </div>
        <dl class="hero-specs">
          <div class="spec">
            <dt class="spec-label">核心依赖</dt>
            <dd class="spec-value">0</dd>
          </div>
          <div class="spec">
            <dt class="spec-label">构建阶段</dt>
            <dd class="spec-value">8</dd>
          </div>
          <div class="spec">
            <dt class="spec-label">Token / 物体</dt>
            <dd class="spec-value">~80k+</dd>
          </div>
          <div class="spec">
            <dt class="spec-label">输出格式</dt>
            <dd class="spec-value">TS</dd>
          </div>
        </dl>
      </div>

      <figure class="viewport reveal">
        <div class="viewport-top">
          <span>SCULPT / LIVE</span>
          <span>THREE.JS</span>
        </div>
        <div class="viewport-stage">
          <HeroCanvas />
          <span class="hud-corner tl"></span>
          <span class="hud-corner tr"></span>
          <span class="hud-corner bl"></span>
          <span class="hud-corner br"></span>
          <span class="hud-label hud-a">PASS 04 / FORM</span>
          <span class="hud-label hud-b">MOVE TO ORBIT</span>
          <span class="hud-live"><i></i> LIVE</span>
        </div>
        <figcaption class="viewport-foot">
          <span>WIREFRAME / PROCEDURAL</span>
          <span>v2.5.0</span>
        </figcaption>
      </figure>
    </div>
  </section>
</template>
