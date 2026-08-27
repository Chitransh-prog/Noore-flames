"use client";

import { useMemo, type CSSProperties } from "react";

export type TypographyChoice = {
  family?: string;
  weights?: Record<string, number>;
  sizes?: Record<string, [number, number]>; // [mobile, desktop]
  lineHeights?: Record<string, number>;
  letterSpacings?: Record<string, string>;
};

export type LandingPageTypographyConfig = {
  headings?: TypographyChoice;
  subheadings?: TypographyChoice;
  body?: TypographyChoice;
};

export type PageTypographyProps = {
  headingFamily?: string;
  subheadingFamily?: string;
  bodyFamily?: string;
  headingSizeMultiplier?: number;
  bodySizeMultiplier?: number;
};

export type LandingPageCustomization = {
  css?: string;
  headingFamily?: string;
  subheadingFamily?: string;
  bodyFamily?: string;
  headingSizeMultiplier?: number;
  bodySizeMultiplier?: number;
};

export function splitTypographyProps<T extends PageTypographyProps>(
  props: T,
): [PageTypographyProps, Omit<T, keyof PageTypographyProps>] {
  const { headingFamily, subheadingFamily, bodyFamily, headingSizeMultiplier, bodySizeMultiplier, ...rest } = props;
  return [
    { headingFamily, subheadingFamily, bodyFamily, headingSizeMultiplier, bodySizeMultiplier },
    rest,
  ];
}

export function usePageTypography(
  recipe: LandingPageTypographyConfig,
  overrides: PageTypographyProps = {},
): LandingPageCustomization {
  const { headingFamily, subheadingFamily, bodyFamily, headingSizeMultiplier, bodySizeMultiplier } = overrides;

  return useMemo(() => {
    let css = "";

    const finalHeading = headingFamily || recipe.headings?.family;
    const finalSubheading = subheadingFamily || recipe.subheadings?.family;
    const finalBody = bodyFamily || recipe.body?.family;

    if (finalHeading) {
      css += `:root { --font-heading: "${finalHeading}", sans-serif; }\n`;
    }
    if (finalSubheading) {
      css += `:root { --font-subheading: "${finalSubheading}", sans-serif; }\n`;
    }
    if (finalBody) {
      css += `:root { --font-body: "${finalBody}", sans-serif; }\n`;
    }

    if (headingSizeMultiplier && headingSizeMultiplier !== 1) {
      css += `:root { --heading-scale: ${headingSizeMultiplier}; }\n`;
    }
    if (bodySizeMultiplier && bodySizeMultiplier !== 1) {
      css += `:root { --body-scale: ${bodySizeMultiplier}; }\n`;
    }

    return {
      css,
      headingFamily: finalHeading,
      subheadingFamily: finalSubheading,
      bodyFamily: finalBody,
      headingSizeMultiplier,
      bodySizeMultiplier,
    };
  }, [recipe, headingFamily, subheadingFamily, bodyFamily, headingSizeMultiplier, bodySizeMultiplier]);
}

export function applyPageCustomization(
  frame: HTMLIFrameElement | null,
  customization?: LandingPageCustomization,
) {
  if (!frame || !customization) return;
  const doc = frame.contentDocument;
  if (!doc) return;

  let styleEl = doc.getElementById("threeui-customization-style");
  if (!styleEl) {
    styleEl = doc.createElement("style");
    styleEl.id = "threeui-customization-style";
    doc.head.appendChild(styleEl);
  }

  styleEl.textContent = customization.css || "";
}

export function postPageCustomization(
  frame: HTMLIFrameElement | null,
  customization?: LandingPageCustomization,
) {
  if (!frame || !frame.contentWindow) return;
  frame.contentWindow.postMessage(
    {
      type: "threeui-customization",
      customization,
    },
    "*",
  );
}
