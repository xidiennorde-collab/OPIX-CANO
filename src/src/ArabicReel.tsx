import React from "react";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type SceneItem = {
  text: string;
  subtitle: string;
  durationInFrames: number;
};

export type ArabicReelProps = {
  scenes: SceneItem[];
};

const SceneCard: React.FC<{ scene: SceneItem; index: number }> = ({
  scene,
  index,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const fadeOut = interpolate(
    frame,
    [Math.max(0, durationInFrames - 15), durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const translateY = interpolate(entrance, [0, 1], [60, 0]);
  const progress = Math.min(1, frame / Math.max(1, durationInFrames - 1));

  return (
    <AbsoluteFill
      style={{
        opacity: fadeOut,
        justifyContent: "space-between",
        padding: "140px 72px",
        direction: "rtl",
        fontFamily: "Tahoma, Arial, sans-serif",
        color: "#F5F5F5",
        background:
          index % 2 === 0
            ? "radial-gradient(circle at 50% 25%, #1F2430 0%, #0B0D12 75%)"
            : "radial-gradient(circle at 50% 75%, #18262A 0%, #0B0D12 75%)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 30,
          opacity: 0.75,
        }}
      >
        <span>OBSIDIAN REEL</span>
        <span>0{index + 1}</span>
      </div>

      <div
        style={{
          transform: `translateY(${translateY}px)`,
          opacity: entrance,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.45,
            textShadow: "0 10px 30px rgba(0,0,0,0.45)",
          }}
        >
          {scene.text}
        </div>

        <div
          style={{
            marginTop: 44,
            display: "inline-block",
            padding: "14px 28px",
            borderRadius: 999,
            backgroundColor: "rgba(255,255,255,0.12)",
            fontSize: 32,
            letterSpacing: 0.5,
          }}
        >
          {scene.subtitle}
        </div>
      </div>

      <div
        style={{
          width: "100%",
          height: 8,
          borderRadius: 999,
          backgroundColor: "rgba(255,255,255,0.15)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: "100%",
            backgroundColor: "#FFFFFF",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const ArabicReel: React.FC<ArabicReelProps> = ({ scenes }) => {
  let currentStart = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0D12" }}>
      {scenes.map((scene, idx) => {
        const from = currentStart;
        currentStart += scene.durationInFrames;
        return (
          <Sequence
            key={idx}
            from={from}
            durationInFrames={scene.durationInFrames}
          >
            <SceneCard scene={scene} index={idx} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
