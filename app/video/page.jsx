"use client";
import React from "react";

export default function VideoPage() {
  return (
    <div className="flex items-center justify-center h-screen bg-black">
      <video
        src="/eyes.mp4"
        autoPlay
        loop
        playsInline
        className="w-full h-full object-cover"
      />
    </div>
  );
}
