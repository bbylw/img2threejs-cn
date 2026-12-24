<script setup>
import LogoMark from './LogoMark.vue'
</script>

<template>
  <footer class="footer">
    <div class="shell">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="brand" href="#top" aria-label="img2threejs 首页">
            <LogoMark :size="34" class="brand-mark" />
            <span class="brand-word">img2<em>threejs</em></span>
          </a>
          <p>把参考图里的物体，以纯代码、程序化的方式重建为可编辑的 Three.js 模型。</p>
          <p class="footer-license">Apache License 2.0</p>
        </div>

        <nav class="footer-col" aria-label="项目链接">
          <h3>项目</h3>
          <ul>
            <li><a href="https://github.com/img2threejs/img2threejs" target="_blank" rel="noopener">GitHub</a></li>
            <li><a href="https://img2threejs.io/" target="_blank" rel="noopener">在线画廊</a></li>
            <li><a href="https://playground.img2threejs.io/" target="_blank" rel="noopener">Playground</a></li>
          </ul>
        </nav>

        <nav class="footer-col" aria-label="文档链接">
          <h3>文档</h3>
          <ul>
            <li><a href="https://github.com/img2threejs/img2threejs/blob/main/docs/INSTALL.md" target="_blank" rel="noopener">安装指南</a></li>
            <li><a href="https://github.com/img2threejs/img2threejs/blob/main/ROADMAP.md" target="_blank" rel="noopener">完整路线图</a></li>
            <li><a href="https://github.com/img2threejs/img2threejs/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener">贡献指南</a></li>
            <li><a href="https://github.com/img2threejs/img2threejs/blob/main/LICENSE" target="_blank" rel="noopener">许可证</a></li>
          </ul>
        </nav>
      </div>

      <div class="footer-bottom">
        <span>IMG2THREEJS / PROCEDURAL THREE.JS</span>
        <span>© 2026 · v2.5.0</span>
        <a href="#top">回到顶部</a>
      </div>
    </div>
  </footer>
</template>
