<script setup>
</script>

<template>
  <section id="features" class="section">
    <div class="shell">
      <div class="section-head reveal">
        <div class="eyebrow">
          <span class="eyebrow-index">01</span>
          <span>CAPABILITIES</span>
          <span class="eyebrow-rule"></span>
          <span class="eyebrow-meta">SCULPT / REVIEW / RIG</span>
        </div>
        <h2 class="section-title">为「可编辑」而生的<br />雕刻流水线</h2>
        <p class="section-lede">
          它不交付一块无法修改的网格，而是交付一份规格、一个 TypeScript 工厂和完整的评审证据。形状、材质与光照都在代码里，每一步都有门控。
        </p>
      </div>

      <div class="bento">
        <article class="card card-wide reveal">
          <div class="card-top"><span>01 / INPUT</span><span>READ / SPEC / CODE</span></div>
          <div class="card-main">
            <div class="card-icon">
              <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect x="3.5" y="5.5" width="16" height="13" rx="1.5" stroke="currentColor" stroke-width="1.4" />
                <path d="M7 15l3-3.5 2.5 3 2.5-4 3 4.5" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" />
                <path d="M21 19.5 28 16v9l-7 3.5-7-3.5v-9l7-3.5 7 3.5-7 3.5-7-3.5M21 23v5.5" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" />
              </svg>
            </div>
            <h3>单图、可编辑重建</h3>
            <p>一张图得到 ObjectSculptSpec 与可 diff 的 TypeScript 工厂。改一个尺寸、重建、再从多个角度复查，而不是重新生成整个资产。</p>
          </div>
          <div class="flow-mini" aria-hidden="true">
            <span>IMAGE</span>
            <i></i>
            <span>SPEC</span>
            <i></i>
            <span>TS</span>
          </div>
        </article>

        <article class="card reveal">
          <div class="card-top"><span>02 / DETAIL</span><span>INVENTORY</span></div>
          <div class="card-icon">
            <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path d="M16 3.5 28 10v12l-12 6.5L4 22V10l12-6.5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" />
              <path d="M16 3.5 20.5 16 16 28.5 11.5 16 16 3.5Z" stroke="currentColor" stroke-width="1.2" opacity="0.7" />
              <path d="M4 10l12 6 12-6" stroke="currentColor" stroke-width="1.2" opacity="0.5" />
            </svg>
          </div>
          <h3>细节优先分析</h3>
          <p>生成代码前先枚举 detailInventory：光泽、倒角、紧固件、雕刻线条、污渍与磨损。每个细节都要映射到真实部件或材质。</p>
        </article>

        <article class="card reveal">
          <div class="card-top"><span>03 / GEOMETRY</span><span>PRE-RENDER</span></div>
          <div class="card-icon">
            <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path d="M16 3 27 8v9c0 6-4.8 10.4-11 12C9.8 27.4 5 23 5 17V8l11-5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" />
              <path d="M10 16.5 14 20l8-8.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </div>
          <h3>渲染前的几何门控</h3>
          <p>秃斑、自交、手性、连接悬空与 UV 绑定都在几何上检查。已知错误的模型不会浪费一次浏览器渲染。</p>
        </article>

        <article class="card reveal">
          <div class="card-top"><span>04 / MATERIAL</span><span>REGISTRY</span></div>
          <div class="card-icon">
            <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <circle cx="16" cy="16" r="12" stroke="currentColor" stroke-width="1.4" />
              <path d="M4 16h24M16 4c4 3.5 4 20 0 24M16 4c-4 3.5-4 20 0 24" stroke="currentColor" stroke-width="1.2" opacity="0.65" />
              <circle cx="16" cy="16" r="3" fill="currentColor" opacity="0.85" />
            </svg>
          </div>
          <h3>材质参考流水线</h3>
          <p>可见材质区域可裁剪、分析并解析到版本化注册表，从受控机位渲染，逐区域对比通过后才被接受。</p>
        </article>

        <article class="card reveal">
          <div class="card-top"><span>05 / RUNTIME</span><span>PIVOTS / SOCKETS</span></div>
          <div class="card-icon">
            <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <circle cx="16" cy="16" r="4" stroke="currentColor" stroke-width="1.4" />
              <path d="M16 3v6M16 23v6M3 16h6M23 16h6" stroke="currentColor" stroke-width="1.4" />
              <circle cx="16" cy="16" r="12" stroke="currentColor" stroke-width="1.2" opacity="0.5" stroke-dasharray="2.5 3.5" />
            </svg>
          </div>
          <h3>可交互与动画就绪</h3>
          <p>sculptRuntime 暴露枢轴、插槽、碰撞体与销毁组；角色再从组件树派生骨架，绑定到共享 Skeleton。</p>
        </article>

        <article class="card card-wide reveal">
          <div class="card-top"><span>06 / DOMAINS</span><span>IMG2 HARNESS</span></div>
          <div class="card-main">
            <div class="card-icon">
              <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <circle cx="8" cy="9" r="3.5" stroke="currentColor" stroke-width="1.4" />
                <circle cx="24" cy="9" r="3.5" stroke="currentColor" stroke-width="1.4" />
                <circle cx="16" cy="24" r="3.5" stroke="currentColor" stroke-width="1.4" />
                <path d="M11.5 9h9M10 12l4.5 9M22 12l-4.5 9" stroke="currentColor" stroke-width="1.3" />
              </svg>
            </div>
            <h3>插件与领域扩展</h3>
            <p>基础内置 generic 与静态 character；CS2 武器、动画角色与环境由独立插件提供。规格增强只抬高质量下限，缺失领域直接报错。</p>
          </div>
          <div class="plugin-chips" aria-label="插件示例">
            <span>plugin-cs2</span>
            <span>plugin-character</span>
            <span>plugin-environment</span>
            <span>hello-cube</span>
            <span>img2glb</span>
          </div>
        </article>

        <article class="card reveal">
          <div class="card-top"><span>07 / CORE</span><span>STDLIB</span></div>
          <div class="card-icon">
            <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path d="M10 6H6v20h4M22 6h4v20h-4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
              <path d="M13 11l-3 5 3 5M19 11l3 5-3 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </div>
          <h3>核心零依赖</h3>
          <p>核心校验脚本只用 Python 3.10+ 标准库与 struct/zlib。没有 pip、PIL、numpy 或 Playwright 需要调试。</p>
        </article>
      </div>
    </div>
  </section>
</template>
