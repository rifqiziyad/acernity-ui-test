import { AnimatedModalDemo } from "@/components/animated-model-test";
import { VortexDemo } from "@/components/vortex-demo";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";
import { AuroraBackgroundDemo } from "@/components/aurora-backgorund-demo";
import { GlowingEffectDemoSecond } from "@/components/glowing-effect-demo";
import { GlobeDemo } from "@/components/globe-demo";
import { TextGenerateEffectDemo } from "@/components/text-generete-effect-demo";
import { MacbookScrollDemo } from "@/components/macbook-scroll-demo";
import WebglCanvas from "@/components/web-gl-canvas";

export default function Home() {
  return (
    <>
      {/* <WebglCanvas /> */}
      <TextGenerateEffectDemo />
      <MacbookScrollDemo />
      <AnimatedModalDemo />
      <VortexDemo />
      <div className="h-[40rem] flex items-center justify-center">
        <TextHoverEffect text="ACET" />
      </div>
      <AuroraBackgroundDemo />
      <GlowingEffectDemoSecond />
      <GlobeDemo />
    </>
  );
}
