import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const Specification = ({ bgWhite }) => {
  const containerRef = useRef(null);
  const horizontalRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const horizontalSection = horizontalRef.current;
    if (!container || !horizontalSection) return;

    const scrollWidth = horizontalSection.scrollWidth - window.innerWidth;
    const horizontalScroll = gsap.to(horizontalSection, {
      x: -scrollWidth,
      ease: "none",
    });
    ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: () => `+=${scrollWidth}`,
      pin: true,
      animation: horizontalScroll,
      scrub: 1,
    });
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <>
      <div
        ref={containerRef}
        className="transition-colors duration-500 overflow-hidden"
        style={{ background: bgWhite ? "#fff" : "#111", height: "105vh" }}
      >
        {/* Heading */}
        <h1
          className="text-black font-[Regular] text-[7vw] ml-8 relative z-10 -top-5"
          style={{ marginLeft: "2rem" }}
        >
          Experience
          <span className="italic text-[#F7CB74] text-[8vw] ">GREATNESS</span>
        </h1>
        {/* Horizontal Scroll */}
        <div
          ref={horizontalRef}
          className="flex items-center h-1/2" // change h-1/2 if you want less height
          style={{ width: "300vw", marginTop: "9vh" }}
        >
          <div className="h-[82vh] w-screen flex-col ">
            <div className="h-[50%] w-screen flex">
              <div className="w-[60%] flex flex-col items-center justify-center gap-7  ">
                <h1 className="font-[Heading] text-[4.5vh] Outline2">
                  Maximum driving dynamics with M xDrive.
                </h1>
                <p className="font-[Paragraph] text-black text-[3vh] ">
                  The new High-Performance M TwinPower Turbo inline 6-cylinder
                  petrol engine in the BMW M4 Competition Coupé with M xDrive
                  delivers a powerful 390 kW (530 hp) on the road. It is
                  characterised by outstanding power development and its
                  typically distinctive M sound.
                </p>
              </div>
              <div className="w-[40%] flex items-center justify-center ">
                <video
                  autoPlay
                  loop
                  muted
                  className="w-[35vw] h-[35vh] object-cover rounded-3xl "
                  src="/engine.mp4"
                ></video>
              </div>
            </div>
            <div className="h-[50%] w-screen flex   ">
              <div className="w-[40%] flex items-center justify-center  ">
                <video
                  autoPlay
                  loop
                  muted
                  className="w-[35vw] h-[35vh] object-cover  rounded-3xl "
                  src="/cylinder.mp4"
                ></video>
              </div>
              <div className="w-[60%] flex gap-4 flex-col items-center justify-center ">
                <h1 className="font-[Heading] text-[4.5vh] Outline2">
                  BMW Curved Display: simply everything in view.
                </h1>
                <p className="font-[Paragraph] text-black text-[3vh] ">
                  Intuitively and simply operate the large BMW Curved Display
                  with new Operating System 8.5 by voice command using the BMW
                  Intelligent Personal Assistant. Alternatively, control it
                  using the touchscreen or iDrive Controller.{" "}
                </p>
              </div>
            </div>
          </div>
          <div className="h-[82vh] w-screen flex-col ">
            <div className="h-[50%] w-screen flex">
              <div className="w-[60%] flex gap-4 flex-col items-center justify-center  ">
                <h1 className="font-[Heading] text-[5.5vh] Outline2">
                  Peak performance in every gear
                </h1>
                <p className="font-[Paragraph] text-black text-[3vh] ">
                  All shift characteristics are available to you, thanks to
                  8-speed M Steptronic sport transmission with Drivelogic. From
                  extremely sporty to comfortable.
                </p>
              </div>
              <div className="w-[40%] flex items-center justify-center ">
                <video
                  autoPlay
                  loop
                  muted
                  className="w-[35vw] h-[35vh] object-cover rounded-3xl "
                  src="/gear.mp4"
                ></video>
              </div>
            </div>
            <div className="h-[50%] w-screen flex   ">
              <div className="w-[40%] flex items-center justify-center  ">
                <video
                  autoPlay
                  loop
                  muted
                  className="w-[35vw] h-[35vh] object-cover rounded-3xl "
                  src="/dashboard.mp4"
                ></video>
              </div>
              <div className="w-[60%] flex gap-4 flex-col items-center justify-center ">
                <h1 className="font-[Heading] text-[4.5vh] Outline2">
                  BMW Curved Display: simply everything in view.
                </h1>
                <p className="font-[Paragraph] text-black text-[3vh] ">
                  Intuitively and simply operate the large BMW Curved Display
                  with new Operating System 8.5 by voice command using the BMW
                  Intelligent Personal Assistant. Alternatively, control it
                  using the touchscreen or iDrive Controller.{" "}
                </p>
              </div>
            </div>
          </div>
          <div className="h-[82vh] w-screen flex-col ">
            <div className="h-[50%] w-screen flex">
              <div className="w-[60%] flex gap-4 flex-col items-center justify-center  ">
                <h1 className="font-[Heading] text-[5.5vh] Outline2">
                  Stylishly under control.
                </h1>
                <p className="font-[Paragraph] text-black text-[3vh] ">
                  Featuring moulded thumb rests, the flattened M leather
                  steering wheel is comfortable to grip. It also includes a
                  12-o'clock position mark and M logo.
                </p>
              </div>
              <div className="w-[40%] flex items-center justify-center ">
                <video
                  autoPlay
                  loop
                  muted
                  className="w-[35vw] h-[35vh] object-cover rounded-3xl "
                  src="/steering.mp4"
                ></video>
              </div>
            </div>
            <div className="h-[50%] w-screen flex   ">
              <div className="w-[40%] flex items-center justify-center  ">
                <video
                  autoPlay
                  loop
                  muted
                  className="w-[35vw] h-[35vh] object-cover rounded-3xl "
                  src="/tire.mp4"
                ></video>
              </div>
              <div className="w-[60%] flex gap-4 flex-col items-center justify-center ">
                <h1 className="font-[Heading] text-[4.5vh] Outline2">
                  Lightweight construction, strong brake power.
                </h1>
                <p className="font-[Paragraph] text-black text-[3vh] ">
                  M Compound brakes with blue brake calipers pack quite a punch.
                  They deliver outstanding deceleration, thanks to the special
                  material mix. Even in wet conditions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
