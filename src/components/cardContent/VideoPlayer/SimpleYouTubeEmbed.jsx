"use client";

import React from "react";

// 🔎 Extrae ID desde URL o ID directo
const extractYouTubeId = (input) => {
  if (!input) return "";

  if (/^[a-zA-Z0-9_-]{11}$/.test(input)) return input;

  try {
    const url = new URL(input);

    if (url.hostname === "youtu.be") {
      return url.pathname.replace("/", "");
    }

    if (url.searchParams.get("v")) {
      return url.searchParams.get("v");
    }

    return "";
  } catch {
    return "";
  }
};

const SimpleYouTubeEmbed = ({
  video,
  titleOptions = {},
  layoutOptions = {},
  frameOptions = {},
}) => {

  const id = extractYouTubeId(video);
  const videoUrl = id ? `https://www.youtube.com/embed/${id}?rel=0` : null;

  /* ---------------------------------------------
     Title Options
  --------------------------------------------- */

  const {
    text = "",
    color = "text-primary",
    size = "text-size-4 sm:text-size-6",
    weight = "font-bold",
    align = "text-center",
    margin = "mb-spacing-2",
  } = titleOptions;

  /* ---------------------------------------------
     Layout Options
  --------------------------------------------- */

  const {
    sectionBg = "bg-transparent",
    padding = "py-spacing-2 px-4",
    containerWidth = "max-w-4xl",
    gap = "gap-4",
  } = layoutOptions;

  /* ---------------------------------------------
     Frame Options
  --------------------------------------------- */

  const {
    ratio = "16/9",
    borderColor = "border-none",
    borderRadius = "rounded-lg",
    shadow = "shadow-lg",
  } = frameOptions;

  const [w, h] = ratio.split("/").map(Number);
  const aspect = (h / w) * 100;

  return (
    <section className={`w-full ${sectionBg} ${padding}`}>
      <div className={`mx-auto flex flex-col ${containerWidth} ${gap}`}>

        {/* Title */}
        {text && (
          <h2 className={`${align} ${color} ${size} ${weight} ${margin}`}>
            {text}
          </h2>
        )}

        {/* Video */}
        {videoUrl ? (
          <div className="w-full flex justify-center">
            <div
              className={`relative w-full ${borderColor} ${borderRadius} ${shadow}`}
              style={{ paddingBottom: `${aspect}%` }}
            >
              <iframe
                src={videoUrl}
                title="YouTube video"
                className="absolute top-0 left-0 w-full h-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        ) : (
          <p className="text-center text-red-500">
            Video de YouTube no válido
          </p>
        )}

      </div>
    </section>
  );
};

export default SimpleYouTubeEmbed;