<script setup>
const demos = [
  { name: 'Sony WF-1000XM3 耳机 + 充电盒', meta: '硬表面物体 / 耳机', slug: 'sony-wf1000xm3', tag: 'SONY / HARD SURFACE' },
  { name: '哆啦 A 梦之家', meta: '等距微缩场景', slug: 'doraemon-house', tag: 'DORAEMON / DIORAMA' },
  { name: 'Girl Character', meta: '角色 / 绑定与材质', slug: 'girl-character', tag: 'CHARACTER / RIGGED' },
  { name: 'Warrior', meta: '角色 / 硬表面混合', slug: 'warrior', tag: 'CHARACTER / HYBRID' },
  { name: 'AWP Medusa v2', meta: 'CS2 武器皮肤', slug: 'awp-medusa-v2', tag: 'CS2 / WEAPON' },
  { name: 'BMX Endurance', meta: '硬表面物体 / 载具', slug: 'bmx-endurance', tag: 'BMX / HARD SURFACE' },
]
</script>

<template>
  <section class="section" id="demos">
    <div class="section-header reveal">
      <span class="section-tag">// 在线演示</span>
      <h2 class="section-title">画廊中的每一个模型都是生成的代码</h2>
      <p class="section-subtitle">完全由基础几何体、程序化着色器和生成的几何结构构建。在你的浏览器中实时运行 —— 没有网格文件，无需下载。</p>
    </div>
    <div class="demos-grid">
      <div v-for="(demo, index) in demos" :key="demo.slug" class="demo-card reveal">
        <div class="demo-thumb" aria-hidden="true">
          <span class="demo-thumb-index">{{ String(index + 1).padStart(2, '0') }}</span>
          <span class="demo-thumb-tag">{{ demo.tag }}</span>
        </div>
        <div class="demo-info">
          <h4>{{ demo.name }}</h4>
          <p>{{ demo.meta }}</p>
          <div class="demo-links">
            <a :href="`https://img2threejs.io/#/x/${demo.slug}`" target="_blank" rel="noopener">在画廊中查看</a>
          </div>
        </div>
      </div>
    </div>
    <p class="demos-more reveal">
      画廊源码位于
      <a href="https://github.com/img2threejs/img2threejs-showcase" target="_blank" rel="noopener">img2threejs-showcase</a>，
      也可以直接打开
      <a href="https://playground.img2threejs.io/" target="_blank" rel="noopener">Playground</a>
      试跑自己的参考图（需要登录）。
    </p>
  </section>
</template>
