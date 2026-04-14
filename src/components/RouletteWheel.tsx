import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';

interface RouletteWheelProps {
  items: string[];
  isSpinning: boolean;
  onSpinEnd: (winner: string) => void;
}

const RouletteWheel: React.FC<RouletteWheelProps> = ({ items, isSpinning, onSpinEnd }) => {
  const controls = useAnimation();
  const [rotation, setRotation] = useState(0);

  const colors = [
    '#7c3aed', '#4f46e5', '#db2777', '#2563eb', 
    '#9333ea', '#c026d3', '#0891b2', '#059669'
  ];

  useEffect(() => {
    if (isSpinning) {
      const spinDuration = 3; // seconds
      const extraSpins = 5 + Math.random() * 5; // rotate 5-10 times
      const randomOffset = Math.random() * 360;
      const targetRotation = rotation + (extraSpins * 360) + randomOffset;
      
      controls.start({
        rotate: targetRotation,
        transition: {
          duration: spinDuration,
          ease: [0.2, 0, 0.2, 1], // Custom cubic-bezier for "deceleration"
        }
      }).then(() => {
        setRotation(targetRotation % 360);
        
        const sliceAngle = 360 / items.length;
        const finalAngle = targetRotation % 360;
        
        // SVG가 -90도 회전되어 있으므로 0도 슬라이스가 12시 방향에서 시작함.
        // 룰렛이 시계방향(Clockwise)으로 회전하므로, 
        // 12시 포인터에 걸리는 아이템은 0도에서 시계 반대방향(Counter-Clockwise)으로 계산해야 함.
        const adjustedAngle = (360 - finalAngle) % 360;
        const winnerIndex = Math.floor(adjustedAngle / sliceAngle);
        onSpinEnd(items[winnerIndex]);
      });
    }
  }, [isSpinning]);

  const sliceAngle = 360 / items.length;

  return (
    <div className="relative w-80 h-80 flex items-center justify-center">
      {/* Pointer */}
      <div className="absolute top-[-20px] left-1/2 -ml-4 w-8 h-10 z-20">
        <div className="w-full h-full bg-pink-500 shadow-lg" style={{ clipPath: 'polygon(50% 100%, 0 0, 100% 0)' }} />
      </div>

      <motion.div
        animate={controls}
        initial={{ rotate: 0 }}
        className="w-full h-full relative rounded-full shadow-[0_0_50px_rgba(124,58,237,0.4)] border-4 border-white/10"
        style={{ transformOrigin: 'center' }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
          {items.map((item, i) => {
            const startAngle = i * sliceAngle;
            const endAngle = (i + 1) * sliceAngle;
            
            // Generate Path for slice
            const x1 = 50 + 50 * Math.cos((Math.PI * startAngle) / 180);
            const y1 = 50 + 50 * Math.sin((Math.PI * startAngle) / 180);
            const x2 = 50 + 50 * Math.cos((Math.PI * endAngle) / 180);
            const y2 = 50 + 50 * Math.sin((Math.PI * endAngle) / 180);
            
            const largeArcFlag = sliceAngle > 180 ? 1 : 0;
            const d = `M 50 50 L ${x1} ${y1} A 50 50 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;
            
            // Calculate text position
            const textAngle = startAngle + sliceAngle / 2;
            const tx = 50 + 35 * Math.cos((Math.PI * textAngle) / 180);
            const ty = 50 + 35 * Math.sin((Math.PI * textAngle) / 180);

            return (
              <g key={i}>
                <path d={d} fill={colors[i % colors.length]} stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
                <text
                  x={tx}
                  y={ty}
                  fill="white"
                  fontSize="4"
                  fontWeight="bold"
                  textAnchor="middle"
                  alignmentBaseline="middle"
                  transform={`rotate(${textAngle + 90}, ${tx}, ${ty})`}
                >
                  {item.length > 5 ? item.substring(0, 4) + '..' : item}
                </text>
              </g>
            );
          })}
          {/* Center Hole shadow */}
          <circle cx="50" cy="50" r="5" fill="rgba(0,0,0,0.2)" />
        </svg>
      </motion.div>
      
      {/* Center Pin */}
      <div className="absolute w-12 h-12 bg-white/20 backdrop-blur-md rounded-full border border-white/30 z-10 flex items-center justify-center shadow-lg">
        <div className="w-3 h-3 bg-white rounded-full" />
      </div>
    </div>
  );
};

export default RouletteWheel;
