import React from "react";
import { Composition } from "remotion";
import { ArabicReel, ArabicReelProps } from "./ArabicReel";

const defaultScenes: ArabicReelProps["scenes"] = [
  {
    text: "في زحمة الأيام، الثبات الهادئ يصنع الفارق.",
    subtitle: "المشهد 1 • البداية",
    durationInFrames: 120,
  },
  {
    text: "لا تحتاج إلى ضجيج لتبني شيئاً حقيقياً يدوم.",
    subtitle: "المشهد 2 • الجوهر",
    durationInFrames: 120,
  },
  {
    text: "ابدأ بخطوة واحدة اليوم، والباقي يتراكم.",
    subtitle: "المشهد 3 • الخلاصة",
    durationInFrames: 120,
  },
];

export const RemotionRoot: React.FC = () => {
  const totalDuration = defaultScenes.reduce(
    (sum, scene) => sum + scene.durationInFrames,
    0
  );

  return (
    <Composition
      id="ArabicReel"
      component={ArabicReel}
      durationInFrames={totalDuration}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        scenes: defaultScenes,
      }}
    />
  );
};
