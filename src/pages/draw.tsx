/* eslint-disable react-hooks/immutability */
/* eslint-disable @typescript-eslint/no-unused-vars */

import React, { useState, useEffect, useRef } from "react";

import wheel from "../assets/image/parts/wheel.png";
import wheelFrame from "../assets/image/parts/draw-wheel-desk.png";
import wheelCenter from "../assets/image/parts/draw-wheel-desk-cover.png";
import backgroundImg from "../assets/image/parts/background.png";
import { ResultPanel } from "@/components/resultPanel";

const DrawAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // STATE
  const [isSpinning, setIsSpinning] = useState(false);
  const [winningNumber, setWinningNumber] = useState<number | string | null>(null);
  const [showResult, setShowResult] = useState(false);

  // INTERNAL REFS
  const animationRef = useRef<number | null>(null);

  const rotationRef = useRef(0);
  const spinSpeedRef = useRef(0);

  const ballAngleRef = useRef(0);
  const ballRadiusRef = useRef(0);
  const ballAngularVelocityRef = useRef(0);

  const spinningRef = useRef(false);
  const isRollingRef = useRef(false);
  const isFallingRef = useRef(false);

  const rollProgressRef = useRef(0);
  const fallProgressRef = useRef(0);

  const winningIndexRef = useRef(-1);
  const restRadiusRef = useRef(0);

  const fallFinishedRef = useRef(false);

  // IMAGE REFS
  const bgImageRef = useRef<HTMLImageElement | null>(null);
  const wheelFrameRef = useRef<HTMLImageElement | null>(null);
  const wheelImageRef = useRef<HTMLImageElement | null>(null);
  const wheelCenterRef = useRef<HTMLImageElement | null>(null);

  // CONSTANTS
  const BALL_OUTER_TRACK = 0.93;
  const WHEEL_FRICTION = 0.997;
  const ANGLE_ALIGNMENT_OFFSET = 0.09;

  const wheelOrder: (number | string)[] = [
    0,
    28,
    9,
    26,
    30,
    11,
    7,
    20,
    32,
    17,
    5,
    22,
    34,
    15,
    3,
    24,
    36,
    13,
    1,
    "00",
    27,
    10,
    25,
    29,
    12,
    8,
    19,
    31,
    18,
    6,
    21,
    33,
    16,
    4,
    23,
    35,
    14,
    2,
  ];

  // AUTO START
  useEffect(() => {
    const timeout = setTimeout(() => spin(), 2000);
    return () => clearTimeout(timeout);
  }, []);

  // ==========================================================================================
  // DRAW CANVAS (WITH BACKGROUND IMAGE FIRST — FIXES WHITE BACKGROUND)
  // ==========================================================================================
  const drawWheel = (
    ctx: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
    rotation: number,
    ballAngle: number,
    ballRadius: number,
  ) => {
    const bg = bgImageRef.current;

    // Draw background directly in canvas
    if (bg?.complete) {
      ctx.filter = "blur(25px)";
      ctx.drawImage(bg, 0, 0, canvas.width, canvas.height);
      ctx.filter = "none";
    } else {
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    // WHEEL FRAME
    const frameImg = wheelFrameRef.current;
    if (frameImg?.complete) {
      const size = canvas.height * 0.95;
      ctx.drawImage(frameImg, cx - size / 2, cy - size / 2, size, size);
    }

    // NUMBER WHEEL
    const wheelImg = wheelImageRef.current;
    const wheelSize = canvas.height * 0.63;

    if (wheelImg?.complete) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rotation);
      ctx.drawImage(wheelImg, -wheelSize / 2, -wheelSize / 2, wheelSize, wheelSize);
      ctx.restore();
    }

    // BALL
    if (ballRadius > 0) {
      const bx = cx + Math.cos(ballAngle) * ballRadius;
      const by = cy + Math.sin(ballAngle) * ballRadius;

      ctx.fillStyle = "rgba(0,0,0,0.35)";
      ctx.beginPath();
      ctx.ellipse(bx + 4, by + 6, 10, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      const grad = ctx.createRadialGradient(bx - 4, by - 4, 0, bx, by, 11);
      grad.addColorStop(0, "#fff");
      grad.addColorStop(0.3, "#e6e6e6");
      grad.addColorStop(0.8, "#9b9b9b");
      grad.addColorStop(1, "#626262");

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(bx, by, 10, 0, Math.PI * 2);
      ctx.fill();
    }

    // CENTER OVERLAY
    const centerImg = wheelCenterRef.current;
    if (centerImg?.complete) {
      const cSize = canvas.height * 0.95;
      ctx.drawImage(centerImg, cx - cSize / 2, cy - cSize / 2, cSize, cSize);
    }
  };

  // ==========================================================================================
  // MAIN ANIMATION LOOP (UNCHANGED)
  // ==========================================================================================
  const animate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const outerRadius = canvas.height * 0.4;
    const wheelSize = canvas.height * 0.63;
    const wheelRadius = wheelSize / 2;
    const pocketRingRadius = wheelRadius * 1.02;

    rotationRef.current += spinSpeedRef.current;
    spinSpeedRef.current *= WHEEL_FRICTION;

    const anglePerPocket = (Math.PI * 2) / wheelOrder.length;

    // FREE SPIN
    if (spinningRef.current) {
      ballAngularVelocityRef.current = -spinSpeedRef.current * 1.8;
      ballAngleRef.current += ballAngularVelocityRef.current;

      if (ballRadiusRef.current === 0) ballRadiusRef.current = outerRadius * BALL_OUTER_TRACK;
      else ballRadiusRef.current -= 0.0025 + 0.025 * (1 - spinSpeedRef.current);

      // Ball reaches pocket ring
      if (ballRadiusRef.current <= pocketRingRadius + 3) {
        spinningRef.current = false;
        isRollingRef.current = true;

        let rel = ballAngleRef.current - rotationRef.current + Math.PI / 2;
        rel = ((rel % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);

        const index = Math.floor(rel / anglePerPocket);

        winningIndexRef.current = index;
        setWinningNumber(wheelOrder[index]);

        rollProgressRef.current = 0;
      }
    }

    // ROLLING
    else if (isRollingRef.current) {
      const dt = 0.022;
      const t = Math.min(1, rollProgressRef.current);

      ballAngleRef.current += ballAngularVelocityRef.current * 0.85;
      ballAngularVelocityRef.current *= 0.92;

      ballRadiusRef.current -= 0.35;
      rollProgressRef.current += dt;

      if (t >= 0.2 || Math.abs(ballAngularVelocityRef.current) < 0.004) {
        isRollingRef.current = false;
        isFallingRef.current = true;
        fallProgressRef.current = 0;
      }
    }

    // FALLING
    else if (isFallingRef.current) {
      const pocketAngle =
        rotationRef.current +
        winningIndexRef.current * anglePerPocket -
        Math.PI / 2 +
        ANGLE_ALIGNMENT_OFFSET;

      const t = fallProgressRef.current;
      const eased = t * t * (3 - 2 * t);

      ballAngleRef.current += ballAngularVelocityRef.current * 0.5;

      const angleDiff =
        ((pocketAngle - ballAngleRef.current + Math.PI * 3) % (Math.PI * 2)) - Math.PI;

      ballAngleRef.current += angleDiff * 0.05;

      const fallDepth = wheelRadius * 0.45;
      ballRadiusRef.current = wheelRadius - fallDepth * eased;

      ballAngleRef.current += Math.sin(t * 24) * 0.01 * (1 - t);

      fallProgressRef.current += 0.022;

      if (fallProgressRef.current >= 1) {
        isFallingRef.current = false;
        fallFinishedRef.current = true;
      }
    }

    // LOCKED IN POCKET
    else if (!isFallingRef.current && winningIndexRef.current !== -1) {
      const pocketAngle =
        rotationRef.current +
        winningIndexRef.current * anglePerPocket -
        Math.PI / 2 +
        ANGLE_ALIGNMENT_OFFSET;

      ballAngleRef.current = pocketAngle - 0.1;
    }

    // TRIGGER RESULT PANEL
    if (fallFinishedRef.current && !showResult) {
      fallFinishedRef.current = false;

      setTimeout(() => {
        setShowResult(true);
      }, 2000);
    }

    drawWheel(ctx, canvas, rotationRef.current, ballAngleRef.current, ballRadiusRef.current);

    animationRef.current = requestAnimationFrame(animate);
  };

  // ==========================================================================================
  // LOAD IMAGES
  // ==========================================================================================
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = 1000;
    canvas.height = 800;

    const bg = new Image();
    bg.src = backgroundImg;
    bgImageRef.current = bg;

    const w = new Image();
    const f = new Image();
    const c = new Image();

    w.src = wheel;
    f.src = wheelFrame;
    c.src = wheelCenter;

    wheelImageRef.current = w;
    wheelFrameRef.current = f;
    wheelCenterRef.current = c;

    bg.onload =
      w.onload =
      f.onload =
      c.onload =
        () => {
          const ctx = canvas.getContext("2d");
          if (ctx) drawWheel(ctx, canvas, 0, 0, 0);
        };

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  // ==========================================================================================
  // START SPIN
  // ==========================================================================================
  const spin = () => {
    spinningRef.current = true;
    isRollingRef.current = false;
    isFallingRef.current = false;

    fallFinishedRef.current = false;
    setShowResult(false);

    rotationRef.current = 0;
    spinSpeedRef.current = 0;
    ballAngleRef.current = 0;
    ballRadiusRef.current = 0;

    setWinningNumber(null);

    const canvas = canvasRef.current;
    if (!canvas) return;

    spinSpeedRef.current = 0.11 + Math.random() * 0.02;
    ballAngleRef.current = Math.random() * Math.PI * 2;
    ballRadiusRef.current = canvas.height * 0.4 * BALL_OUTER_TRACK;

    animationRef.current = requestAnimationFrame(animate);
  };

  // ==========================================================================================
  // UI
  // ==========================================================================================
  return (
    <div className="relative flex h-screen w-screen items-center justify-center overflow-hidden">
      {/* CANVAS — NOW INCLUDES BACKGROUND */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full object-cover" />

      {/* RESULT PANEL */}
      {showResult && winningNumber !== null && <ResultPanel winningNumber={winningNumber} />}

      <style>{`
        @keyframes slideDown {
          0% { transform: translateY(-100%); opacity: 0; }
          60% { transform: translateY(10%); opacity: 1; }
          100% { transform: translateY(0); opacity: 1; }
        }
        .animate-slideDown {
          animation: slideDown 1.3s cubic-bezier(.16,.82,.48,1) forwards;
        }
      `}</style>
    </div>
  );
};

export default DrawAnimation;
