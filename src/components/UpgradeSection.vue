<script setup>
</script>

<template>
  <section id="release" class="section section-tint">
    <div class="shell">
      <div class="section-head reveal">
        <div class="eyebrow">
          <span class="eyebrow-index">09</span>
          <span>RELEASE</span>
          <span class="eyebrow-rule"></span>
          <span class="eyebrow-meta">CURRENT / v2.5.0</span>
        </div>
        <h2 class="section-title">这一版，<br />把细节交回代码</h2>
        <p class="section-lede">
          单图程序化入口让可编辑请求有明确路径，细节构造指南让复杂截面可以被逐步测量、重建与复查。
        </p>
      </div>

      <div class="release-layout">
        <div class="release-version reveal">
          <span class="release-label">CURRENT RELEASE</span>
          <p class="release-number">2.5.0</p>
          <p class="release-codename">Editable procedural details</p>
          <span class="release-chip">当前版本</span>
        </div>

        <div class="release-content">
          <div class="release-features">
            <article class="release-card reveal">
              <p class="card-top"><span>01 / ENTRY</span><span>PROCEDURAL-GENERIC</span></p>
              <h3>单图程序化入口</h3>
              <p>
                可编辑、程序化或纯代码的单物体请求走 --profile procedural-generic：方法卡指导判断但不测量物体，运行记录区分观察、推断与未知。仅允许本地测量的私有图片不会送入模型。
              </p>
            </article>
            <article class="release-card reveal">
              <p class="card-top"><span>02 / DETAIL</span><span>CONSTRUCTION</span></p>
              <h3>细节构造指南</h3>
              <p>
                台阶式空心边框、带真实开孔的非对称板件、分阶段径向细节，都可以改一个尺寸、重建并从多个角度复查。静态样例能标记贴合接触，但不构成连续间隙或运动证明。
              </p>
            </article>
          </div>

          <div class="release-notes">
            <article class="release-note reveal">
              <h4>材质参考流水线</h4>
              <p>命名区域、裁剪、注册表、受控渲染与逐区域比较门依次衔接。低置信度区域保持 probe 或 request-input。</p>
            </article>
            <article class="release-note reveal">
              <h4>插件领域</h4>
              <p>plugin-cs2、plugin-character、hello-cube 与 img2glb 通过 harness 安装；plugin-environment 需要授权访问。缺失领域直接失败。</p>
            </article>
            <article class="release-note reveal">
              <h4>坦诚的局限</h4>
              <p>单张图像无法揭示被遮挡的侧面或内部。无法达到所要求的保真度，是一个有效且可预期的结果。</p>
            </article>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
