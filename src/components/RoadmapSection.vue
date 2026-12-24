<script setup>
const items = [
  { version: 'v1.0', status: 'shipped', label: '已发布', title: '物体流水线', body: '分阶段雕刻、渲染对比参考图的评审循环、可交互就绪的层级结构。' },
  { version: 'v1.1', status: 'shipped', label: '已发布', title: '细节优先分析', body: '强制性的细节清单与严格质量门。光泽、倒角、紧固件、线条、污渍都有证据链接。' },
  { version: 'v1.2', status: 'shipped', label: '已发布', title: '人形角色生成器', body: '解剖学轨道、比例锁定与特征放置阶段；世界空间人形组件树与角色构建通道。' },
  { version: 'v1.3', status: 'shipped', label: '已发布', title: '质量与效率', body: 'Divine Eye 确定性评审、输入完整性与几何真实性门控、CIEDE2000 色彩数学，以及四种身体结构的生物生成器。' },
  { version: 'v1.4', status: 'shipped', label: '已发布', title: '武器更新', body: 'CS2 图像匹配重建：来源感知摄入、投影优先表面处理、按武器家族区分的适配器与结构性评审门。' },
  { version: 'v1.5', status: 'shipped', label: '已发布', title: '角色更新', body: '从组件树派生骨架并绑定 SkinnedMesh，测地线蒙皮、五阶段毛发、手性门、材质验收门与可恢复状态。' },
  { version: 'v2.0', status: 'shipped', label: '已发布', title: '插件更新', body: '领域注册表、只升不降的规格增强、带来源的发射目标插槽、按插件生效的阻断门，以及 img2 harness。' },
  { version: 'v2.0.1', status: 'shipped', label: '已发布', title: '配置预检', body: '档案预检与插件安装指引，让缺失的插件在构建开始前就被发现。' },
  { version: 'v2.5.0', status: 'current', label: '当前版本', current: true, title: '可编辑的程序化细节', body: '单图请求走 procedural-generic 入口；细节构造指南覆盖台阶式空心边框、带真实开孔的非对称板件与分阶段径向细节。' },
  { version: 'FUTURE', status: 'planned', label: '规划中', title: '角色拆分 / 环境 / 游戏流水线 / 动画', body: '静态 character 并入插件；建筑、房间、街道与植被；Unity / Unreal 导出与 Blender 桥接；自动绑定与 Mixamo 兼容。均未确定日期。' },
  { version: 'v3.0', status: 'planned', label: '远景', title: '程序化世界更新', body: '多视角重建、程序化城市生成、语义化世界理解。AI Studio 暂未排期。' },
]
</script>

<template>
  <section id="roadmap" class="section section-tint">
    <div class="shell">
      <div class="section-head reveal">
        <div class="eyebrow">
          <span class="eyebrow-index">06</span>
          <span>ROADMAP</span>
          <span class="eyebrow-rule"></span>
          <span class="eyebrow-meta">ASSET / WORLD</span>
        </div>
        <h2 class="section-title">从资产，到世界</h2>
        <p class="section-lede">
          每一个版本解决一类真实约束：先让物体可重建，再让细节可控，然后让角色、武器与插件各自成立。未来主题尚未确定日期。
        </p>
      </div>

      <ol class="roadmap">
        <li
          v-for="item in items"
          :key="item.version + item.title"
          class="roadmap-row reveal"
          :class="{ 'is-current': item.current }"
        >
          <div class="roadmap-meta">
            <span class="roadmap-ver">{{ item.version }}</span>
            <span class="status" :class="`status-${item.status}`">{{ item.label }}</span>
          </div>
          <div class="roadmap-copy">
            <h3>{{ item.title }}</h3>
            <p>{{ item.body }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>
