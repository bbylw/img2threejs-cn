<script setup>
import DemoGlyph from './DemoGlyph.vue'

const demos = [
  { name: 'Sony WF-1000XM3', meta: '耳机 + 充电盒 / 硬表面', tag: 'SONY / HARD SURFACE', variant: 'sony', slug: 'sony-wf1000xm3' },
  { name: '哆啦 A 梦之家', meta: '等距微缩场景', tag: 'DORAEMON / DIORAMA', variant: 'house', slug: 'doraemon-house' },
  { name: 'Girl Character', meta: '角色 / 绑定与材质', tag: 'CHARACTER / RIGGED', variant: 'character', slug: 'girl-character' },
  { name: 'Warrior', meta: '角色 / 硬表面混合', tag: 'CHARACTER / HYBRID', variant: 'warrior', slug: 'warrior' },
  { name: 'AWP Medusa v2', meta: 'CS2 武器皮肤', tag: 'CS2 / WEAPON', variant: 'awp', slug: 'awp-medusa-v2' },
  { name: 'BMX Endurance', meta: '载具 / 硬表面', tag: 'BMX / HARD SURFACE', variant: 'bmx', slug: 'bmx-endurance' },
]
</script>

<template>
  <section id="demos" class="section section-tint">
    <div class="shell">
      <div class="section-head reveal">
        <div class="eyebrow">
          <span class="eyebrow-index">04</span>
          <span>SHOWCASE</span>
          <span class="eyebrow-rule"></span>
          <span class="eyebrow-meta">RUNNING IN BROWSER</span>
        </div>
        <h2 class="section-title">画廊里的每一个模型，<br />都是生成的代码</h2>
        <p class="section-lede">
          没有网格文件，没有下载。全部由基础几何体、程序化着色器与生成的几何结构实时运行。下面的线稿对应各作品的程序化结构研究。
        </p>
      </div>

      <div class="demo-grid">
        <article v-for="(demo, index) in demos" :key="demo.slug" class="demo-card reveal">
          <div class="demo-head">
            <span>{{ String(index + 1).padStart(2, '0') }}</span>
            <span>{{ demo.tag }}</span>
          </div>
          <div class="demo-art">
            <DemoGlyph :variant="demo.variant" />
            <span class="demo-corner" aria-hidden="true"></span>
          </div>
          <div class="demo-body">
            <div class="demo-copy">
              <h3>{{ demo.name }}</h3>
              <p class="demo-meta">{{ demo.meta }}</p>
            </div>
            <a
              class="demo-link"
              :href="`https://img2threejs.io/#/x/${demo.slug}`"
              target="_blank"
              rel="noopener"
            >在画廊中查看</a>
          </div>
        </article>
      </div>

      <div class="demos-foot reveal">
        <p>结构研究为程序化线稿，实际模型请打开画廊实时查看。</p>
        <p class="demos-links">
          源码在
          <a href="https://github.com/img2threejs/img2threejs-showcase" target="_blank" rel="noopener">img2threejs-showcase</a>，
          也可以打开
          <a href="https://playground.img2threejs.io/" target="_blank" rel="noopener">Playground</a>
          试跑自己的参考图。
        </p>
      </div>
    </div>
  </section>
</template>
