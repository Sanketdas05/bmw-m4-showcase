import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 84; // your image count
const IMG_PATH = "/frame/compressed_images/"; // "/frames/" with trailing slash

const FrameSequence = ({ onFinish }) => {
  const canvasRef = useRef();
  const imagesRef = useRef([]);
  const animationFrameIndex = useRef(0);
  const isFinished = useRef(false);

  // Preload all images
  useEffect(() => {
    let loaded = 0;
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new window.Image();
      img.src = `${IMG_PATH}ezgif-frame-${String(i + 1).padStart(3, "0")}.jpg`;
      img.onload = () => {
        loaded++;
        if (loaded === TOTAL_FRAMES) drawFrame(0);
        if (loaded === TOTAL_FRAMES && !isFinished.current) isFinished.current = true;
        console.log("All images loaded");
      };
      img.onerror = () => {
        console.error("Failed to load frame:", img.src);
      }
      imagesRef.current[i] = img;
    }
    return () => { imagesRef.current = []; }
  }, []);

  function drawFrame(index) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const img = imagesRef.current[index];

    // DEBUG fallback fill: see a red screen if nothing loads
    if (!img || !img.complete || img.naturalWidth === 0) {
      ctx.fillStyle = "red";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      return;
    }

    // Fit image in canvas center
    const scale = Math.min(
      canvas.width / img.width,
      canvas.height / img.height
    );
    const nw = img.width * scale;
    const nh = img.height * scale;
    const x = (canvas.width - nw) / 2;
    const y = (canvas.height - nh) / 2;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, x, y, nw, nh);
    // Console debug
    // console.log(`Drawing frame ${index + 1}/${TOTAL_FRAMES}`, img.src);
  }

  useEffect(() => {
    ScrollTrigger.create({
      trigger: canvasRef.current,
      start: "top top",
      end: `+=${TOTAL_FRAMES * 2}`,
      scrub: 1,
      onUpdate: (self) => {
        const idx = Math.floor(self.progress * (TOTAL_FRAMES - 1));
        animationFrameIndex.current = idx;
        drawFrame(idx);
        if (idx === TOTAL_FRAMES - 1 && !isFinished.current) {
          isFinished.current = true;
          if (onFinish) onFinish();
        }
      },
      markers: false,
    });

    // Handle window resize
    const handleResize = () => {
      drawFrame(animationFrameIndex.current);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [imagesRef.current, onFinish]);

  return (
    <div style={{
      width: '100vw',
      height: `${TOTAL_FRAMES * 4}px`,
      position: "relative",
      inset: 0,
      zIndex: 30,
      pointerEvents: "none"
    }}>
      <canvas
        ref={canvasRef}
        style={{
          width: "100vw",
          height: "100vh",
          display: "block",
          position: "fixed",
          top: 0, left: 0,
          pointerEvents: "none",
          background: "transparent"
        }}
      />
    </div>
  );
};

export default FrameSequence;
