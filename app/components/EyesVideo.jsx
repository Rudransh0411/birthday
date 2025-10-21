"use client";

export default function EyesVideo() {
  return (
    <div className="w-screen h-screen bg-black flex justify-center items-center overflow-hidden">
      <video
        src="/eyes.mp4"       // your video name
        autoPlay
        loop
        muted={false}         // set true if autoplay doesn't work on mobile
        controls={false}
        playsInline
        className="w-full h-full object-cover fade-in"
      />
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .fade-in {
          animation: fadeIn 2s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
}
