import React, { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { CarContainer } from "./Components/CarContainer";
import { Environment, ContactShadows, OrbitControls } from "@react-three/drei";
import { Overlay } from "./Components/Overlay";
import Marquee from "./Components/Marquee";
import { ScrollVideo } from "./Components/ScrollVideo";
import { Specification } from "./Components/Specification";


import RotatingCar from "./Components/RotatingCar";

const colors = [
  // Bold/Signature
  { name: "San Marino Blue", color: "#232D49" },
  { name: "Sao Paulo Yellow", color: "#C4D13A" },
  { name: "Individual Frozen Orange", color: "#F36422" },
  { name: "Isle of Man Green", color: "#196141" },
  { name: "Toronto Red", color: "#BC0716" },
  { name: "Tanzanite Blue II", color: "#1A2847" },
  // Sleek neutral/sport
  { name: "Dravit Grey Metallic", color: "#57585B" },

  { name: "Black Sapphire", color: "#141519" },
  // Unique/Showcase
  { name: "Frozen Portimao Blue", color: "#3262AC" },
  { name: "Aventurine Red", color: "#7B1421" },

  { name: "Urban Green", color: "#57664F" },
];
// In LenisProvider only:

const App = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [bgWhite, setBgWhite] = useState(false);
  const [carColor, setCarColor] = useState(colors[0].color);

  const handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = -(e.clientY / window.innerHeight) * 2 + 1;
    setMousePosition({ x, y });
  };
  
  return (
    <>
      <div
        className="w-full  bg-[#111] relative"
        onMouseMove={handleMouseMove}
        id="home"
        style={{
          overflowX: "hidden",
          overflowY: "auto",
          minHeight: "100vh",
          background: bgWhite ? "#fff" : "#111",
        }}
      >
        <Overlay />* /*
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <Canvas camera={{ position: [0, 0, 8], fov: 50 }} shadows>
            <Environment preset="city" />
            <ambientLight intensity={0.5} />
            <spotLight
              position={[10, 10, 10]}
              angle={0.15}
              penumbra={1}
              intensity={1}
              castShadow
            />
            <CarContainer mousePosition={mousePosition} />
            <ContactShadows
              position={[0, -1.4, 0]}
              opacity={0.5}
              scale={10}
              blur={2.5}
              far={4}
            />
          </Canvas>
          *
        </div>
        */
      </div>
      <div className="bg-black overflow-hidden">
        <div>
          <Marquee speed={25}>
            <span
              className="font-[Regular]"
              style={{ marginRight: "3vw", color: "white", fontSize: "8vw" }}
            >
              Competition
            </span>
            <span
              className="font-[Regular] Outline italic "
              style={{ marginRight: "3vw", color: "white", fontSize: "8vw" }}
            >
              Competition
            </span>
            <span
              className="font-[Regular]"
              style={{ marginRight: "3vw", color: "white", fontSize: "8vw" }}
            >
              Competition
            </span>
            <span
              className="font-[Regular] Outline italic"
              style={{ marginRight: "3vw", color: "white", fontSize: "8vw" }}
            >
              Competition
            </span>
            <span
              className="font-[Regular]"
              style={{ marginRight: "3vw", color: "white", fontSize: "8vw" }}
            >
              Competition
            </span>
            <span
              className="font-[Regular] Outline italic"
              style={{ marginRight: "3vw", color: "white", fontSize: "8vw" }}
            >
              Competition
            </span>
          </Marquee>
        </div>
        <div>
          <ScrollVideo setBgWhite={setBgWhite} />
          <div>
            <div
              className="transition-colors duration-700"
              style={{ height: "90vh", background: bgWhite ? "#fff" : "#111" }}
            ></div>
          </div>
          <Specification bgWhite={bgWhite} />
          <RotatingCar />
          <div className="bg-black overflow-hidden">
            <div>
              <Marquee speed={25}>
                <span
                  className="font-[Regular]"
                  style={{
                    marginRight: "3vw",
                    color: "white",
                    fontSize: "8vw",
                  }}
                >
                  Competition
                </span>
                <span
                  className="font-[Regular] Outline italic "
                  style={{
                    marginRight: "3vw",
                    color: "white",
                    fontSize: "8vw",
                  }}
                >
                  Competition
                </span>
                <span
                  className="font-[Regular]"
                  style={{
                    marginRight: "3vw",
                    color: "white",
                    fontSize: "8vw",
                  }}
                >
                  Competition
                </span>
                <span
                  className="font-[Regular] Outline italic"
                  style={{
                    marginRight: "3vw",
                    color: "white",
                    fontSize: "8vw",
                  }}
                >
                  Competition
                </span>
                <span
                  className="font-[Regular]"
                  style={{
                    marginRight: "3vw",
                    color: "white",
                    fontSize: "8vw",
                  }}
                >
                  Competition
                </span>
                <span
                  className="font-[Regular] Outline italic"
                  style={{
                    marginRight: "3vw",
                    color: "white",
                    fontSize: "8vw",
                  }}
                >
                  Competition
                </span>
              </Marquee>
            </div>
          </div>
          <footer className="w-full h-[50vh] flex flex-col  bg-[#111] ">
            <h1
              className="text-white font-[heading] text-[7vw]  "
              style={{ marginLeft: 15 }}
            >
              made with <span className="text-red-600">❤</span> by{" "}
              <a
                href="https://www.linkedin.com/in/sanket-das05/"
                className="hover:text-red-500 ease-in duration-100"
                target="new"
              >
                sanket
              </a>
            </h1>
            <div
              className="h-[9vh] w-[9vh]  z-10 absolute right-16 bottom-20 rounded-full text-center flex items-center justify-center transition-all group"
              style={{ boxShadow: "0 2px 20px #2224", cursor: "pointer" }}
              onClick={() => {
                if (window.lenisInstance) {
                  window.lenisInstance.scrollTo(0, { duration: 2 });
                } else {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
            >
              <a
                href="#home"
                className="w-full h-full flex items-center justify-center"
              >
                <svg
                  fill="#fff"
                  viewBox="0 0 32 32"
                  version="1.1"
                  xmlns="http://www.w3.org/2000/svg"
                  className="transition-transform duration-300 group-hover:rotate-30"
                  style={{
                    width: "60px",
                    height: "60px",
                    display: "block",
                    margin: "0 auto",
                  }}
                >
                  <title>Top</title>
                  <path d="M11.25 15.688l-7.656 7.656-3.594-3.688 11.063-11.094 11.344 11.344-3.5 3.5z"></path>
                </svg>
              </a>
            </div>
            <p className="text-white font-[regular] text-[2vw]  text-center">
              © 2025 BMW AG. All rights reserved.
            </p>
          </footer>
        </div>
      </div>
    </>
  );
};

export default App;
