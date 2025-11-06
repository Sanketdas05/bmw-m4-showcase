import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export const ScrollVideo = ({ setBgWhite}) => {
  const videoContainerRef = useRef();
  const bSpanRef = useRef();

  useEffect(() => {
    const el = videoContainerRef.current;
    const bEl = bSpanRef.current;
    if (!el || !bEl) return;

    // Video scale and move
    gsap.fromTo(
      el,
      {
        scale: 0.7,
        x: 0,
        borderRadius: "5vw",
      },
      {
        scale: 4.2,
        borderRadius: "1vw",
        x: 200,
        ease: "power1.out",
        scrollTrigger: {
          trigger: el,
          start: "top center",
          end: "bottom center",
          scrub: true,
          onUpdate: (self) => {
            // Turns white at the end, back to black when scrolling up
            setBgWhite(self.progress >= 0.99 ? true : false); 
        },
      }
    },[setBgWhite] );

    // Move 'B' as video scales
    gsap.to(bEl, {
      opacity: 0,
      ease: "power1.out",
      scrollTrigger: {
        trigger: el, // pin to same scroll section as video
        start: "top center",
        end: "bottom center",
        scrub: true,
      },
    });
  }, []);

  return (
    <div className="relative  text-center ">
      {/* Use separate ref for the B */}
      <span
        ref={bSpanRef}
        className="absolute text-white text-[15vw] font-[Heading] left-45 z-5"
      >
        B
      </span>
      {/* Ref is on the video container */}
      <div
        className="absolute h-[15vw] w-[24vw] top-14 left-95 z-2 rounded-5xl"
        
      >
        <video
          src="/BMW.mp4"
          autoPlay
          loop
          muted
          className="w-full h-full object-cover"
          ref={videoContainerRef}
        />
      </div>
      <div className="absolute right-29 z-0">
        <span className="text-white text-[15vw] font-[Heading]">M</span>
        <span className="text-white text-[15vw] font-[Heading]">W</span>
      </div>
    </div>
  );
};
