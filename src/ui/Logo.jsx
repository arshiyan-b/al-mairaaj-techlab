import React from "react";
import logo from "./logo.svg?raw";

/** The Al Mairaaj logo. Its dark strokes take the text colour, so it works on both themes. */
export default function Logo({ className = "" }) {
  return <span role="img" aria-label="Al Mairaaj" className={`al-logo inline-block [&>svg]:h-full [&>svg]:w-auto ${className}`} dangerouslySetInnerHTML={{ __html: logo }} />;
}
