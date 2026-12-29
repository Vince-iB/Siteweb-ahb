"use client";
import {useNativeValue,NativeText} from "@/components/site/VisualPage";
export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  text,
  punchline,
  align = "center",
  theme = "light",
  visualTitle, visualEyebrow, visualText,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  text?: string;
  punchline?: string;
  align?: "center" | "left";
  theme?: "light" | "dark";
  visualTitle?:string; visualEyebrow?:string; visualText?:string;
}) {
  const customTitle=useNativeValue(visualTitle||'',title),rawEyebrow=useNativeValue(visualEyebrow||'',eyebrow),customEyebrow=visualEyebrow==='teamsEyebrow'&&/^(les )?équipes phares$/i.test(String(rawEyebrow||'').trim())?'Les équipes fanions':rawEyebrow,customText=useNativeValue(visualText||'',text);
  title=customTitle;eyebrow=customEyebrow;text=customText;
  const eyebrowColor = theme === "dark" ? "text-club-yellow" : "text-club-gold";
  const titleColor = theme === "dark" ? "text-white" : "text-ink";
  const textColor = theme === "dark" ? "text-club-text" : "text-ink-muted";

  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      {eyebrow && align === "left" && (
        <p className={`flex items-center gap-3 font-subtitle text-sm tracking-[0.3em] ${eyebrowColor} uppercase`}>
          <span className={`h-4 w-0.5 ${theme === "dark" ? "bg-club-yellow" : "bg-club-yellow-hover"}`} aria-hidden />
          {visualEyebrow?<NativeText field={visualEyebrow}>{eyebrow}</NativeText>:eyebrow}
        </p>
      )}
      {eyebrow && align === "center" && (
        <p className={`font-subtitle text-sm tracking-[0.3em] ${eyebrowColor} uppercase`}>
          {visualEyebrow?<NativeText field={visualEyebrow}>{eyebrow}</NativeText>:eyebrow}
        </p>
      )}
      <h2 className={`ah-section-title font-display text-5xl sm:text-6xl tracking-wide ${titleColor} mt-1`}>{visualTitle?<NativeText field={visualTitle}>{title}</NativeText>:title}</h2>
      {subtitle && (
        <p className={`font-subtitle text-xl sm:text-2xl ${textColor} mt-2`}>{subtitle}</p>
      )}
      {text && (
        <p className={`font-sans ${textColor} mt-4 max-w-2xl ${align === "center" ? "mx-auto" : ""} leading-relaxed`}>
          {visualText?<NativeText field={visualText}>{text}</NativeText>:text}
        </p>
      )}
      {punchline && (
        <p
          className={`font-subtitle text-lg mt-4 max-w-2xl mx-auto italic font-semibold ${
            theme === "dark" ? "text-club-yellow" : "text-club-gold"
          }`}
        >
          {punchline}
        </p>
      )}
    </div>
  );
}
