import React, { memo } from "react";
import "./Marquee.css";

const Marquee = memo(({ speed = 25, children }) => (
  <div className="marquee-container">
    <div
      className="marquee-content"
      style={{
        animationDuration: `${speed}s`
      }}
    >
      {/* Repeat children twice for seamless infinite scroll */}
      <div className="marquee-flex">
        {children}
        {children}
      </div>
    </div>
  </div>
));

export default Marquee;
