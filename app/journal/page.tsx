"use client";

import { ChapterReveal } from "@/components/scroll/ChapterReveal";

const chapters = [
  {
    title: "Prologue: The ascent",
    description: "A skyline blurred into starlight as ZEPHYR lifted beyond the city grid."
  },
  {
    title: "Chapter I: Sky lounge",
    description: "Passengers glided through stratospheric hush, encapsulated by adaptive light."
  },
  {
    title: "Chapter II: Aurora sweep",
    description: "Energy rings shimmered as the pod banked into a cinematic arc."
  }
];

export default function JournalPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 pb-24">
      <div className="space-y-4">
        <p className="text-xs uppercase tracking-[0.4em] text-electric-cyan/70">Journal</p>
        <h1 className="text-4xl font-[var(--font-orbitron)] text-white">Flight chapters</h1>
        <p className="text-white/70">
          Scroll through the cinematic storyboards that define the ZEPHYR experience.
        </p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {chapters.map((chapter, index) => (
          <ChapterReveal key={chapter.title} index={index} {...chapter} />
        ))}
      </div>
    </div>
  );
}
