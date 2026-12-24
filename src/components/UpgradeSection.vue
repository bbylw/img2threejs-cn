<script setup>
</script>

<template>
  <section class="section cost-section" id="upgrade">
    <div class="section-header reveal">
      <span class="section-tag">// 当前版本</span>
      <h2 class="section-title">v2.5.0：让细节也能在代码里继续编辑</h2>
      <p class="section-subtitle">单图程序化入口、插件领域与材质参考流水线，把模型的 token 留给观察、判断与代码。</p>
    </div>
    <div class="features-grid">
      <div class="feature-card reveal">
        <div class="feature-icon">A</div>
        <h3>单图程序化入口</h3>
        <p>可编辑、程序化或纯代码的单物体请求走 --profile procedural-generic：方法卡指导判断但不测量物体，运行记录区分观察、推断与未知。本地检索默认开启，引用外部技术文档需要记录许可与来源回执。私有图片若只允许本地测量，就绝不送入模型。</p>
      </div>
      <div class="feature-card reveal">
        <div class="feature-icon">B</div>
        <h3>细节构造指南</h3>
        <p>台阶式空心边框、带真实开孔的非对称板件、分阶段径向细节，都可以照着指南改一个尺寸、重建并从多个角度复查。静态样例能标记贴合接触，但不构成连续间隙或运动证明；无法执行的检查保持 unmeasured。</p>
      </div>
    </div>
    <div class="cost-cards" style="margin-top: 2rem;">
      <div class="cost-card reveal">
        <h4>材质参考流水线</h4>
        <p>命名区域 → 裁剪与观察 → 材质注册表 → 受控机位渲染 → 逐区域比较门。注册表从不凭颜色单独判断，低置信度区域保持 probe 或 request-input。</p>
      </div>
      <div class="cost-card reveal">
        <h4>插件领域</h4>
        <p>plugin-cs2、plugin-character、hello-cube 与 img2glb 通过 img2 harness 安装，plugin-environment 需要获得授权的 GitHub 访问。插件只抬高质量下限；请求的领域缺失时直接失败，不会静默退回通用流程。</p>
      </div>
      <div class="cost-card reveal">
        <h4>坦诚的局限</h4>
        <p>单张图像无法揭示被遮挡的侧面或内部。硬表面物体表现出色；角色是风格化重建，而非照片级相似。"从这张图像无法达到所要求的保真度"是一个有效且可预期的结果。</p>
      </div>
    </div>
  </section>
</template>
