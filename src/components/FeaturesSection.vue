<script setup>
</script>

<template>
  <section class="section" id="features">
    <div class="section-header reveal">
      <span class="section-tag">// 核心能力</span>
      <h2 class="section-title">不只是建模，是一整套雕刻流水线</h2>
      <p class="section-subtitle">给它一张物体的参考图，它生成一个用 TypeScript 编写的 THREE.Group 工厂函数 —— 附带运行时层级结构，让结果可以直接用于动画，而不是一块死物。</p>
    </div>
    <div class="features-grid">
      <div class="feature-card reveal">
        <div class="feature-icon">&#9670;</div>
        <h3>单图、可编辑重建</h3>
        <p>一张图得到一份 ObjectSculptSpec 与一个可 diff 的 TypeScript 工厂。几何、材质与光照都在代码里，可以逐个部件修改尺寸、重建并复查结果，而不是交付一个无法编辑的网格。</p>
      </div>
      <div class="feature-card reveal">
        <div class="feature-icon">&#9673;</div>
        <h3>细节优先分析</h3>
        <p>生成代码之前，流水线会枚举 detailInventory（身份定义性小细节清单）：光泽、倒角/圆角、螺丝/铆钉、雕刻线条、污渍与磨损。每个细节都必须映射到真实部件或材质条目。</p>
      </div>
      <div class="feature-card reveal">
        <div class="feature-icon">&#9651;</div>
        <h3>渲染前的几何门控</h3>
        <p>秃斑、自交、手性错误、连接悬空与 UV 绑定都在几何上检查，任何可测量的错误都在打开浏览器之前被拦下，绝不把一次渲染花在已知有问题的模型上。</p>
      </div>
      <div class="feature-card reveal">
        <div class="feature-icon">&#9632;</div>
        <h3>材质参考流水线</h3>
        <p>每个可见材质区域都可以裁剪、分析，并解析到版本化的 Three.js 材质注册表，再拟合进规格、从受控机位渲染，只有逐区域对比门通过后才被接受。</p>
      </div>
      <div class="feature-card wide reveal">
        <div>
          <div class="feature-icon">&#9678;</div>
          <h3>可交互与动画就绪</h3>
          <p>模型通过 root.userData.sculptRuntime 暴露运行时层级：枢轴（pivots）、插槽（sockets）、碰撞体（colliders）、销毁组。角色构建再从组件树派生骨架并绑定到共享 Skeleton，root.userData.rig 的 bound 标记由实际绑定结果计算。</p>
        </div>
        <div>
          <div class="feature-icon">&#9733;</div>
          <h3>插件与领域扩展</h3>
          <p>基础内置 generic 与静态 character 档案；CS2 武器、动画角色、环境等由独立的 img2 插件提供。规格增强只抬高门槛、不降低门槛，缺失的领域会直接报错，绝不会静默退回通用流程。</p>
        </div>
      </div>
    </div>
  </section>
</template>
