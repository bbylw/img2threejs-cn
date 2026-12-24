<script setup>
</script>

<template>
  <section class="section" id="roadmap">
    <div class="section-header reveal">
      <span class="section-tag">// 路线图</span>
      <h2 class="section-title">从资产到世界，从世界到生产</h2>
      <p class="section-subtitle">发展脉络：资产（v1.4-v1.5）→ 世界 → 生产 → 程序化世界（v3.0）。当前版本 v2.5.0 聚焦可编辑的程序化细节。</p>
    </div>
    <div class="roadmap-timeline">
      <div class="roadmap-item reveal">
        <div>
          <div class="roadmap-version">v1.0</div>
          <span class="roadmap-status status-shipped">已发布</span>
        </div>
        <div class="roadmap-content">
          <h4>物体流水线</h4>
          <p>分阶段雕刻、渲染对比参考图的评审循环、可交互就绪的层级结构。</p>
        </div>
      </div>
      <div class="roadmap-item reveal">
        <div>
          <div class="roadmap-version">v1.1</div>
          <span class="roadmap-status status-shipped">已发布</span>
        </div>
        <div class="roadmap-content">
          <h4>细节优先分析</h4>
          <p>强制性的细节清单、严格质量门。光泽、倒角、紧固件、线条、污渍 —— 每个细节都有证据链接。</p>
        </div>
      </div>
      <div class="roadmap-item reveal">
        <div>
          <div class="roadmap-version">v1.2</div>
          <span class="roadmap-status status-shipped">已发布</span>
        </div>
        <div class="roadmap-content">
          <h4>人形角色生成器</h4>
          <p>解剖学轨道、比例锁定与特征放置阶段。世界空间人形组件树模板，角色材质，角色构建通道。</p>
        </div>
      </div>
      <div class="roadmap-item reveal">
        <div>
          <div class="roadmap-version">v1.3</div>
          <span class="roadmap-status status-shipped">已发布</span>
        </div>
        <div class="roadmap-content">
          <h4>质量与效率</h4>
          <p>Divine Eye 确定性评审框架、输入完整性与几何真实性门控、基于参考的纹理与渐变分析、CIEDE2000 色彩数学。生物生成器：4 种身体结构方案。</p>
        </div>
      </div>
      <div class="roadmap-item reveal">
        <div>
          <div class="roadmap-version">v1.4</div>
          <span class="roadmap-status status-shipped">已发布</span>
        </div>
        <div class="roadmap-content">
          <h4>武器更新</h4>
          <p>CS2 图像匹配重建：来源感知的摄入、投影优先的表面处理、按武器家族区分的适配器与结构性评审门。v1.4.1 进一步加入部件覆盖、Glock-18 装配契约与剥图草模证据。</p>
        </div>
      </div>
      <div class="roadmap-item reveal">
        <div>
          <div class="roadmap-version">v1.5</div>
          <span class="roadmap-status status-shipped">已发布</span>
        </div>
        <div class="roadmap-content">
          <h4>角色更新</h4>
          <p>从组件树派生骨架并绑定 SkinnedMesh，测地线蒙皮、五阶段毛发子系统与头皮暴露硬门、手性门、材质验收门与可恢复的工作流状态。</p>
        </div>
      </div>
      <div class="roadmap-item reveal">
        <div>
          <div class="roadmap-version">v2.0</div>
          <span class="roadmap-status status-shipped">已发布</span>
        </div>
        <div class="roadmap-content">
          <h4>插件更新</h4>
          <p>领域注册表、只抬高门槛的规格增强、带来源的发射目标插槽、按插件生效的阻断门，以及 img2 harness（install/add/doctor）。CS2 独立为 plugin-cs2，动画角色由 plugin-character 提供。</p>
        </div>
      </div>
      <div class="roadmap-item reveal">
        <div>
          <div class="roadmap-version">v2.0.1</div>
          <span class="roadmap-status status-shipped">已发布</span>
        </div>
        <div class="roadmap-content">
          <h4>配置预检</h4>
          <p>档案预检与插件安装指引，让缺失的插件在构建开始前就被发现。</p>
        </div>
      </div>
      <div class="roadmap-item reveal">
        <div>
          <div class="roadmap-version">v2.5.0</div>
          <span class="roadmap-status status-next">当前版本</span>
        </div>
        <div class="roadmap-content">
          <h4>可编辑的程序化细节</h4>
          <p>单图请求走 procedural-generic 入口，细节构造指南覆盖台阶式空心边框、带真实开孔的非对称板件与分阶段径向细节，并明确区分观察、推断与未知。</p>
        </div>
      </div>
      <div class="roadmap-item reveal">
        <div>
          <div class="roadmap-version">未来主题</div>
          <span class="roadmap-status status-planned">规划中</span>
        </div>
        <div class="roadmap-content">
          <h4>角色拆分、环境、游戏流水线与动画</h4>
          <p>静态 character 领域并入 plugin-character；建筑、房间、街道与植被；Unity / Unreal 导出器与 Blender 桥接；自动绑定、蒙皮权重与 Mixamo 兼容。均未确定日期。</p>
        </div>
      </div>
      <div class="roadmap-item reveal">
        <div>
          <div class="roadmap-version">v3.0</div>
          <span class="roadmap-status status-planned">远景</span>
        </div>
        <div class="roadmap-content">
          <h4>程序化世界更新</h4>
          <p>多视角重建、程序化城市生成、语义化世界理解。AI Studio（Web UI、批处理、可视化提示词构建器、云端渲染）暂未排期。</p>
        </div>
      </div>
    </div>
  </section>
</template>
