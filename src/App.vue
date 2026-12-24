<script setup>
import { useScrollReveal } from './composables/useScrollReveal'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import FeaturesSection from './components/FeaturesSection.vue'
import PipelineSection from './components/PipelineSection.vue'
import GatesSection from './components/GatesSection.vue'
import DemosSection from './components/DemosSection.vue'
import CostSection from './components/CostSection.vue'
import RoadmapSection from './components/RoadmapSection.vue'
import QuickStartSection from './components/QuickStartSection.vue'
import ScriptsSection from './components/ScriptsSection.vue'
import UpgradeSection from './components/UpgradeSection.vue'
import FooterSection from './components/FooterSection.vue'

useScrollReveal()
</script>

<template>
  <a class="skip-link" href="#main">跳到主要内容</a>
  <NavBar />
  <main id="main">
    <HeroSection />
    <FeaturesSection />
    <PipelineSection />
    <GatesSection />
    <DemosSection />
    <CostSection />
    <RoadmapSection />
    <QuickStartSection />
    <ScriptsSection />
    <UpgradeSection />
  </main>
  <FooterSection />
</template>
