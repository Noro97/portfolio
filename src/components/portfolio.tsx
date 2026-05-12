'use client';

import { useEffect } from 'react';

import { useTweaks } from '@/hooks/use-tweaks';
import { attachSmoothScroll } from '@/lib/smooth-scroll';
import type { Tweaks } from '@/types';

import { Reveal } from '@/components/ui/reveal';

import {
  Hero$,
  Nav,
  SocialProof,
  Gallery,
  About,
  Contact,
  Footer,
  StatsMarquee,
  Services,
  Process,
  Pricing,
  Press,
  FAQ,
  CTABanner,
  StatPills,
  MediaTiles,
  BentoGrid,
  MentorshipBlock,
  Timeline,
  ToolStack,
  CompareTable,
  Awards,
  ShowReel,
  Writing,
  VisualFeed,
  BigMarquee,
  BriefAssistant,
  AgentPlan,
  CommandPalette,
  MessageDock,
  AnimatedSub,
  PriorityStack,
  StickyBoard,
  ScrubReel,
  ExpandingCards,
  LogoWall,
  ColorPalette,
  MagneticCTA,
  TypewriterBlock,
  TiltShowcase,
  FlapCounter,
  TypeTester,
  ChatTestimonials,
  KeyboardSheet,
  SpotlightSection,
  ImageTrail,
  HorizontalShelf,
  SpinningSticker,
  NowPlaying,
  HoverPreviewRows,
  GlitchSection,
  AvailabilityCalendar,
  ScratchReveal,
} from '@/components/sections';

import {
  TweaksPanel,
  TweakSection,
  TweakRadio,
  TweakSlider,
  TweakToggle,
  TweakColor,
} from '@/components/tweaks';

const DEFAULT_TWEAKS: Tweaks = {
  accent: '#12d3ad',
  density: 32,
  headlineMode: 'direct',
  lightMode: false,
};

const HEADLINE_MODES = ['bold', 'poetic', 'direct'] as const;

export function Portfolio() {
  const [tweaks, setTweak] = useTweaks(DEFAULT_TWEAKS);
  const { accent, density, headlineMode, lightMode } = tweaks;

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', accent);
    document.body.classList.toggle('light', !!lightMode);
  }, [accent, lightMode]);

  useEffect(() => attachSmoothScroll(), []);

  return (
    <>
      <Nav accent={accent} />
      <Hero$ accent={accent} density={density} headlineMode={headlineMode} />
      <Reveal><SocialProof /></Reveal>
      <StatsMarquee accent={accent} />
      <Reveal><StatPills accent={accent} /></Reveal>
      <Reveal><Services accent={accent} /></Reveal>
      <Reveal><MediaTiles accent={accent} /></Reveal>
      <FlapCounter accent={accent} />
      <Reveal><TypewriterBlock accent={accent} /></Reveal>
      <Reveal><Gallery accent={accent} /></Reveal>
      <Reveal><HoverPreviewRows accent={accent} /></Reveal>
      <Reveal><HorizontalShelf accent={accent} /></Reveal>
      <Reveal><TiltShowcase accent={accent} /></Reveal>
      <Reveal><LogoWall accent={accent} /></Reveal>
      <Reveal><ShowReel accent={accent} /></Reveal>
      <Reveal><BentoGrid accent={accent} /></Reveal>
      <Reveal><GlitchSection accent={accent} /></Reveal>
      <Reveal><TypeTester accent={accent} /></Reveal>
      <Reveal><BriefAssistant accent={accent} /></Reveal>
      <Reveal><PriorityStack accent={accent} /></Reveal>
      <Reveal><CompareTable accent={accent} /></Reveal>
      <Reveal><Process accent={accent} /></Reveal>
      <Reveal><AgentPlan accent={accent} /></Reveal>
      <Reveal><ScrubReel accent={accent} /></Reveal>
      <Reveal><Timeline accent={accent} /></Reveal>
      <Reveal><AvailabilityCalendar accent={accent} /></Reveal>
      <Reveal><SpotlightSection accent={accent} /></Reveal>
      <Reveal><About accent={accent} /></Reveal>
      <Reveal><ChatTestimonials accent={accent} /></Reveal>
      <Reveal><ExpandingCards accent={accent} /></Reveal>
      <Reveal><StickyBoard accent={accent} /></Reveal>
      <ImageTrail accent={accent} />
      <Reveal><ToolStack accent={accent} /></Reveal>
      <Reveal><KeyboardSheet accent={accent} /></Reveal>
      <Reveal><ColorPalette accent={accent} /></Reveal>
      <Reveal><MentorshipBlock accent={accent} /></Reveal>
      <Reveal><Pricing accent={accent} /></Reveal>
      <Reveal><Awards accent={accent} /></Reveal>
      <Reveal><Writing accent={accent} /></Reveal>
      <Reveal><ScratchReveal accent={accent} /></Reveal>
      <Reveal><AnimatedSub accent={accent} /></Reveal>
      <Reveal><VisualFeed accent={accent} /></Reveal>
      <Reveal><MagneticCTA accent={accent} /></Reveal>
      <BigMarquee accent={accent} />
      <CommandPalette accent={accent} />
      <MessageDock accent={accent} />
      <SpinningSticker accent={accent} />
      <NowPlaying accent={accent} />
      <Reveal><Press accent={accent} /></Reveal>
      <Reveal><FAQ accent={accent} /></Reveal>
      <Reveal><CTABanner accent={accent} /></Reveal>
      <Reveal><Contact accent={accent} /></Reveal>
      <Reveal><Footer accent={accent} /></Reveal>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Accent" />
        <TweakColor label="Accent color" value={accent} onChange={(v) => setTweak('accent', v)} />
        <TweakSection label="Hero" />
        <TweakRadio
          label="Headline"
          value={headlineMode}
          options={HEADLINE_MODES}
          onChange={(v) => setTweak('headlineMode', v)}
        />
        <TweakSlider
          label="Glyph density"
          min={18}
          max={48}
          step={2}
          value={density}
          onChange={(v) => setTweak('density', v)}
        />
        <TweakSection label="Theme" />
        <TweakToggle label="Light mode" value={lightMode} onChange={(v) => setTweak('lightMode', v)} />
      </TweaksPanel>
    </>
  );
}
