import React, { useState, useEffect, useRef } from "react";
import { Play } from "lucide-react";

import wheel from "../assets/image/parts/wheel.png";
import wheelFrame from "../assets/image/parts/draw-wheel-desk.png";
import wheelCenter from "../assets/image/parts/draw-wheel-desk-cover.png";

const Draw: React.FC = () => {
  // DOM Refs
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // State
  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [winningNumber, setWinningNumber] = useState<number | string | null>(null);
  const [winnings] = useState<number>(126);

  // Animation Loop Ref
  const animationRef = useRef<number | null>(null);

  // Physics & Logic Refs
  const rotationRef = useRef<number>(0);
  const spinSpeedRef = useRef<number>(0);

  const ballAngleRef = useRef<number>(0);
  const ballRadiusRef = useRef<number>(0);
  const ballAngularVelocityRef = useRef<number>(0);

  const spinningRef = useRef<boolean>(false);
  const isRollingRef = useRef<boolean>(false);
  const isFallingRef = useRef<boolean>(false);

  const rollProgressRef = useRef<number>(0);
  const fallProgressRef = useRef<number>(0);

  const winningIndexRef = useRef<number>(-1);
  const restRadiusRef = useRef<number>(0);

  const rollStartRadiusRef = useRef<number>(0);
  const fallStartRadiusRef = useRef<number>(0);

  // Image Asset Refs
  const wheelFrameRef = useRef<HTMLImageElement | null>(null);
  const wheelImageRef = useRef<HTMLImageElement | null>(null);
  const wheelCenterRef = useRef<HTMLImageElement | null>(null);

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

  // --------------------------------------------------------
  // DRAW WHEEL + BALL + CENTER OVERLAY
  // --------------------------------------------------------
  const drawWheel = (
    ctx: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
    rotation: number,
    ballAngle: number,
    ballRadius: number,
  ) => {
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 1️⃣ OUTER FRAME
    const frameImg = wheelFrameRef.current;
    if (frameImg?.complete) {
      const size = canvas.height * 0.95;
      ctx.drawImage(frameImg, cx - size / 2, cy - size / 2, size, size);
    }

    // 2️⃣ NUMBER WHEEL (rotating)
    const wheelImg = wheelImageRef.current;
    const wheelSize = canvas.height * 0.63;
    if (wheelImg?.complete) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rotation);
      ctx.drawImage(wheelImg, -wheelSize / 2, -wheelSize / 2, wheelSize, wheelSize);
      ctx.restore();
    }

    // 3️⃣ BALL
    if (ballRadius > 0) {
      const bx = cx + Math.cos(ballAngle) * ballRadius;
      const by = cy + Math.sin(ballAngle) * ballRadius;

      // Ball Shadow
      ctx.fillStyle = "rgba(0,0,0,0.35)";
      ctx.beginPath();
      ctx.ellipse(bx + 4, by + 6, 10, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      // Ball Body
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

    // 4️⃣ CENTER GLOSS OVERLAY — MUST BE DRAWN LAST
    const centerImg = wheelCenterRef.current;
    if (centerImg?.complete) {
      const cSize = canvas.height * 0.95;
      ctx.drawImage(centerImg, cx - cSize / 2, cy - cSize / 2, cSize, cSize);
    }
  };

  // --------------------------------------------------------
  // MAIN ANIMATION LOOP
  // --------------------------------------------------------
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

    const numPockets = wheelOrder.length;
    const anglePerPocket = (Math.PI * 2) / numPockets;

    // 1️⃣ FREE OUTER SPIN
    if (spinningRef.current) {
      ballAngularVelocityRef.current = -spinSpeedRef.current * 1.8;
      ballAngleRef.current += ballAngularVelocityRef.current;

      if (ballRadiusRef.current === 0) ballRadiusRef.current = outerRadius * BALL_OUTER_TRACK;
      else ballRadiusRef.current -= 0.0025 + 0.025 * (1 - spinSpeedRef.current);

      if (ballRadiusRef.current <= pocketRingRadius + 3) {
        spinningRef.current = false;
        isRollingRef.current = true;

        let rel = ballAngleRef.current - rotationRef.current + Math.PI / 2;
        rel = ((rel % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);

        const index = Math.floor(rel / anglePerPocket);
        winningIndexRef.current = index;

        setWinningNumber(wheelOrder[index]);

        rollProgressRef.current = 0;
        rollStartRadiusRef.current = pocketRingRadius + 3;
      }
    }
    // 2️⃣ SLIDE PHASE
    else if (isRollingRef.current && winningIndexRef.current !== -1) {
      const SLIDE_TIME = 0.2;
      const dt = 0.022;
      const t = Math.min(1, rollProgressRef.current);

      ballAngleRef.current += ballAngularVelocityRef.current * 0.85;
      ballAngularVelocityRef.current *= 0.92;

      ballRadiusRef.current -= 0.35;
      rollProgressRef.current += dt;

      if (t >= SLIDE_TIME || Math.abs(ballAngularVelocityRef.current) < 0.004) {
        isRollingRef.current = false;
        isFallingRef.current = true;
        fallProgressRef.current = 0;
        fallStartRadiusRef.current = ballRadiusRef.current;
      }
    }
    // 3️⃣ FALL INTO POCKET
    else if (isFallingRef.current && winningIndexRef.current !== -1) {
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
      ballRadiusRef.current = fallStartRadiusRef.current - fallDepth * eased;

      ballAngleRef.current += Math.sin(t * 24) * 0.01 * (1 - t);

      fallProgressRef.current += 0.022;

      if (fallProgressRef.current >= 1) {
        isFallingRef.current = false;
        ballAngleRef.current = pocketAngle - 0.09;
        ballRadiusRef.current = pocketRingRadius - fallDepth;
        restRadiusRef.current = ballRadiusRef.current;
      }
    }
    // 4️⃣ LOCKED IN POCKET
    else if (!isFallingRef.current && winningIndexRef.current !== -1) {
      const pocketAngle =
        rotationRef.current +
        winningIndexRef.current * anglePerPocket -
        Math.PI / 2 +
        ANGLE_ALIGNMENT_OFFSET;

      const FINAL_CENTER_OFFSET = -0.1;
      ballAngleRef.current = pocketAngle + FINAL_CENTER_OFFSET;
      ballRadiusRef.current = restRadiusRef.current;
    }

    drawWheel(ctx, canvas, rotationRef.current, ballAngleRef.current, ballRadiusRef.current);
    animationRef.current = requestAnimationFrame(animate);
  };

  // --------------------------------------------------------
  // LOAD IMAGES
  // --------------------------------------------------------
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = 800;
    canvas.height = 600;

    const w = new Image();
    const f = new Image();
    const c = new Image();

    w.src = wheel;
    f.src = wheelFrame;
    c.src = wheelCenter;

    wheelImageRef.current = w;
    wheelFrameRef.current = f;
    wheelCenterRef.current = c;

    const ctx = canvas.getContext("2d");
    if (ctx) {
      const draw = () => drawWheel(ctx, canvas, 0, 0, 0);
      w.onload = draw;
      f.onload = draw;
      c.onload = draw;
    }

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  // --------------------------------------------------------
  // START SPIN
  // --------------------------------------------------------
  const spin = () => {
    if (spinningRef.current || isRollingRef.current || isFallingRef.current) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const outerRadius = canvas.height * 0.4;

    spinningRef.current = true;
    isRollingRef.current = false;
    isFallingRef.current = false;
    winningIndexRef.current = -1;
    restRadiusRef.current = 0;

    rollProgressRef.current = 0;
    fallProgressRef.current = 0;

    setIsSpinning(true);
    setWinningNumber(null);

    spinSpeedRef.current = 0.11 + Math.random() * 0.02;
    ballAngleRef.current = Math.random() * Math.PI * 2;
    ballAngularVelocityRef.current = 0;
    ballRadiusRef.current = outerRadius * BALL_OUTER_TRACK;

    if (!animationRef.current) animationRef.current = requestAnimationFrame(animate);
  };

  // --------------------------------------------------------
  // UI
  // --------------------------------------------------------
  return (
    <div className="h-screen w-full p-6" style={{ backgroundColor: "#0c5a3c" }}>
      <div className="mx-auto flex h-full max-w-7xl gap-6">
        <div className="flex flex-1 items-center justify-center rounded-lg p-6">
          <canvas ref={canvasRef} className="max-h-full max-w-full rounded-xl shadow-2xl" />
        </div>

        <div className="flex w-96 flex-col rounded-lg p-6 text-white">
          <div className="mb-2 text-xl font-bold">AMERICAN ROULETTE</div>

          <div className="mb-4 text-lg">
            Result:{" "}
            {winningNumber !== null ? (
              <span className="font-bold text-yellow-300">{winningNumber}</span>
            ) : (
              <span className="opacity-60">Waiting...</span>
            )}
          </div>

          <button
            onClick={spin}
            disabled={isSpinning}
            className={`flex items-center gap-2 rounded-lg px-8 py-3 font-bold text-white shadow ${
              isSpinning ? "bg-gray-600" : "bg-green-600 hover:bg-green-700"
            } transition`}
          >
            <Play size={20} /> {isSpinning ? "SPINNING..." : "SPIN"}
          </button>

          <div className="mt-10 text-2xl font-bold">${winnings}</div>
        </div>
      </div>
    </div>
  );
};

export default Draw;
