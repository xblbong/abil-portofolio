export default function LiquidGlassFilter() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
    >
      <defs>
        <filter
          id="lg-filter"
          x="-15%"
          y="-15%"
          width="130%"
          height="130%"
          colorInterpolationFilters="sRGB"
        >
          {/* Soften the backdrop before refracting it */}
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="soft" />
          {/* Low-frequency noise drives the gentle liquid displacement */}
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.01 0.014"
            numOctaves="2"
            seed="5"
            result="noise"
          />
          <feDisplacementMap
            in="soft"
            in2="noise"
            scale="4"
            xChannelSelector="R"
            yChannelSelector="G"
            result="displaced"
          />
          {/* Subtle RGB split — kept under 1px so edges stay crisp */}
          <feOffset in="displaced" dx="0.7" dy="0" result="redSource" />
          <feColorMatrix
            in="redSource"
            type="matrix"
            values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
            result="red"
          />
          <feColorMatrix
            in="displaced"
            type="matrix"
            values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
            result="green"
          />
          <feOffset in="displaced" dx="-0.7" dy="0" result="blueSource" />
          <feColorMatrix
            in="blueSource"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
            result="blue"
          />
          <feBlend in="red" in2="green" mode="screen" result="redGreen" />
          <feBlend in="redGreen" in2="blue" mode="screen" result="rgb" />
          <feComposite in="rgb" in2="displaced" operator="in" result="final" />
        </filter>
      </defs>
    </svg>
  );
}
