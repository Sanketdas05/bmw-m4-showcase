import React, { useRef, useEffect, useState, Suspense,memo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment, ContactShadows, Center } from "@react-three/drei"; // Removed OrbitControls
import * as THREE from 'three'; 

const MODEL_URL = "/rotate.glb"; 

// --- Check your console log for the *exact* material names ---
const PAINT_MATERIALS = [
  "untitledBMW_M4CompetitionG82TNR3_2021Coloured_Material_008", 
  "untitledBMW_M4CompetitionG82TNR3_2021PaintTNR_Material_008"
];

// --- Updated color palette based on your image ---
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

// --- Updated to accept targetYRotation prop ---
const CarModel = memo(({ carColor, targetYRotation }) => {
  const { scene, materials } = useGLTF(MODEL_URL);
  const ref = useRef();

  useEffect(() => {
    console.log("Model loaded. Available materials:", materials);
  }, [materials]);

  // --- Smooth rotation logic ---
  useFrame(() => {
    if (ref.current) {
      // Lerp (smoothly animate) the current rotation to the target rotation
      ref.current.rotation.y = THREE.MathUtils.lerp(
        ref.current.rotation.y,
        targetYRotation,
        0.1 // Animation speed (0.1 is smooth)
      );
    }
  });

  useEffect(() => {
    console.log("Attempting to find materials:", PAINT_MATERIALS);
    PAINT_MATERIALS.forEach(name => {
      const actualMaterial = materials[name];
      if (actualMaterial) {
        console.log(`Successfully found and updated material: "${name}"`);
        const mat = actualMaterial;
        mat.map = null;
        mat.color.set(carColor);
        mat.metalness = 0.85;
        mat.roughness = 0.35;
        // --- Increased reflection intensity ---
        mat.envMapIntensity = 2.5;
        if ("clearcoat" in mat) mat.clearcoat = 1.0;
        if ("clearcoatRoughness" in mat) mat.clearcoatRoughness = 0.15;
        mat.needsUpdate = true;
      } else {
        console.warn(`Material with exact name "${name}" not found in model.`);
      }
    });
  }, [carColor, materials]);

  return (
    // --- Using your new tilt setting ---
    <Center 
      ref={ref} 
      scale={260} 
      position={[0, 1, -2.4]} 
      rotation={[0.2, 0, 0]} // <-- This tilts the model up (your setting)
    >
      <primitive 
        object={scene} 
      />
    </Center>
  );
});

// Car Viewer Section (full UI)
const CarRotationSection = memo(() => {
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  // --- State for target rotation ---
  const [targetYRotation, setTargetYRotation] = useState(-45); // Your default rotation
  // --- State for view mode ---
  const [isNightMode, setIsNightMode] = useState(true);

  // --- Handlers for rotation ---
  const rotateLeft = () => {
    // Add 45 degrees (PI / 4)
    setTargetYRotation(targetYRotation + Math.PI / 4);
  };
  
  const rotateRight = () => {
    // Subtract 45 degrees
    setTargetYRotation(targetYRotation - Math.PI / 4);
  };
  
  // --- Handler for view mode toggle ---
  const toggleViewMode = () => {
    setIsNightMode(!isNightMode);
  };


  return (
    // --- Conditional background style ---
    <section 
      className="w-full h-screen relative flex flex-col overflow-hidden" 
      style={isNightMode 
        ? {background: "linear-gradient(180deg, #fff 0%, #000 100%)"}
        : {background: "#ffffff"}
      }
    >
      <h1 className="text-center font-[Regular] text-[#111] text-[5.5vw] py-4">
          Select your look
      </h1>
      
      {/* --- Canvas Wrapper (takes up remaining space) --- */}
      <div className="flex-1 w-full relative">
        <Canvas camera={{ position: [0, 0, 15], fov: 25 }} shadows>
          <Suspense fallback={null}>
            {/* --- Conditional environment preset --- */}
            <Environment preset={isNightMode ? "park" : "city"} />
            
            {/* --- Conditional Lighting Setup --- */}
            <hemisphereLight 
              intensity={isNightMode ? 1.0 : 1.5} 
              groundColor="black" 
            />
            <directionalLight 
              position={[10, 20, 5]} 
              intensity={isNightMode ? 1.5 : 2.0}
              castShadow 
              shadow-mapSize-width={2048} 
              shadow-mapSize-height={2048}
            />
            <directionalLight 
              position={[-10, 10, -5]} 
              intensity={isNightMode ? 0.6 : 1.0} 
            />
            {/* --- End Lighting Setup --- */}

            {/* --- Pass targetYRotation prop --- */}
            <CarModel carColor={selectedColor.color} targetYRotation={targetYRotation} />
            
            {/* --- Your code has no stage, so I am not adding one --- */}
            

            <ContactShadows
              position={[0, -1.2, 0]} 
              opacity={0.4}
              scale={10} 
              blur={3} 
              far={4}
            />
          </Suspense>
          
          {/* --- Removed OrbitControls component --- */}
         
        </Canvas>
        
        {/* --- Rotation Buttons --- */}
          <button
          onClick={rotateLeft}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-black/30 text-white rounded-full hover:bg-black/50 transition-all"
          title="Rotate Right"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
        <button
          onClick={rotateRight}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-black/30 text-white rounded-full hover:bg-black/50 transition-all"
          title="Rotate Left"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>
      
        
        {/* --- View Mode Toggle Button --- */}
        <button
          onClick={toggleViewMode}
          className="absolute top-4 right-4 z-10 p-2 bg-black/30 text-white rounded-full hover:bg-black/50 transition-all"
          title={isNightMode ? "Switch to Day Mode" : "Switch to Night Mode"}
        >
          {isNightMode ? (
            // Sun Icon
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-6.364-.386l1.591-1.591M3 12H.75m.386-6.364l1.591 1.591M12 9a3 3 0 100 6 3 3 0 000-6z" />
            </svg>
          ) : (
            // Moon Icon
            <svg xmlns="https://www.svgrepo.com/show/428807/night-night-mode-moon.svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
            </svg>
          )}
        </button>
      </div>
      
      {/* --- UI Container (no longer absolute positioned) --- */}
      <div className="w-full flex flex-col items-center gap-4 py-6">
        {/* Color pickers */}
        <div className="flex flex-wrap justify-center gap-3 max-w-xs">
          {colors.map((colorObj) => (
            <button
              key={colorObj.name}
              className={`w-10 h-10 rounded-full cursor-pointer shadow-md outline-none transition-all
                ${selectedColor.color === colorObj.color ? 'ring-4 ring-offset-2 ring-gray-700' : 'ring-1 ring-gray-400'}
              `}
              style={{ backgroundColor: colorObj.color }}
              // --- This correctly updates the state ---
              onClick={() => setSelectedColor(colorObj)}
              title={colorObj.name}
            />
          ))}
        </div>
        {/* --- Conditional text color --- */}
        <div 
          className={`text-center text-md font-medium pt-2 transition-colors ${
            isNightMode ? 'text-white' : 'text-gray-800'
          }`}
        >
          {selectedColor.name}
        </div>
      </div>
    </section>
  );
}
);
// Your updated default export
export default CarRotationSection;

