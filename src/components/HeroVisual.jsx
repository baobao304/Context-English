export function HeroVisual() {
  return (
    <div className="hero-visual">
      <svg
        className="hero-illustration"
        viewBox="0 0 400 400"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Decorative circles */}
        <circle cx="320" cy="80" r="35" fill="rgba(90, 122, 228, 0.1)" />
        <circle cx="350" cy="120" r="20" fill="rgba(79, 120, 255, 0.15)" />

        {/* Main illustration - stylized figure with chat bubbles */}
        <g>
          {/* Head */}
          <circle cx="200" cy="100" r="30" fill="#ef8ec3" opacity="0.9" />

          {/* Body */}
          <rect
            x="180"
            y="135"
            width="40"
            height="50"
            fill="#10233f"
            opacity="0.9"
            rx="8"
          />

          {/* Arms */}
          <rect
            x="140"
            y="145"
            width="40"
            height="16"
            fill="#10233f"
            opacity="0.7"
            rx="8"
          />
          <rect
            x="220"
            y="145"
            width="40"
            height="16"
            fill="#10233f"
            opacity="0.7"
            rx="8"
          />

          {/* Chat bubbles */}
          <g className="chat-bubble chat-bubble-1">
            <rect x="80" y="70" width="80" height="45" fill="#7ab1f4" rx="12" />
            <polygon points="80,90 65,80 75,95" fill="#4f78ff" />
            <text
              x="120"
              y="98"
              fill="white"
              fontSize="12"
              fontWeight="600"
              textAnchor="middle"
            >
              Hello!
            </text>
          </g>

          <g className="chat-bubble chat-bubble-2">
            <rect
              x="240"
              y="110"
              width="90"
              height="50"
              fill="#22c55e"
              rx="12"
            />
            <polygon points="330,130 355,125 330,140" fill="#22c55e" />
            <text
              x="285"
              y="132"
              fill="white"
              fontSize="11"
              fontWeight="600"
              textAnchor="middle"
            >
              How are you?
            </text>
          </g>
        </g>

        {/* Bottom decorative elements */}
        <circle cx="80" cy="340" r="25" fill="rgba(79, 120, 255, 0.12)" />
        <circle cx="350" cy="360" r="30" fill="rgba(79, 120, 255, 0.1)" />
        <path
          d="M 50 250 Q 100 270 150 250"
          stroke="rgba(79, 120, 255, 0.2)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
