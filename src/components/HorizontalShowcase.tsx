"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

export default function HorizontalShowcase() {
  const plane1 = useRef<HTMLDivElement>(null);
  const plane2 = useRef<HTMLDivElement>(null);
  const plane3 = useRef<HTMLDivElement>(null);

  const requestRef = useRef<number | null>(null);
  const vx = useRef<number>(0);
  const vy = useRef<number>(0);

  const lerp = (start: number, end: number, amt: number) =>
    start * (1 - amt) + end * amt;

  const animate = () => {
    vx.current = lerp(vx.current, 0, 0.08);
    vy.current = lerp(vy.current, 0, 0.08);

    if (plane1.current) {
      gsap.set(plane1.current, {
        x: `+=${vx.current}`,
        y: `+=${vy.current}`,
      });
    }

    if (plane2.current) {
      gsap.set(plane2.current, {
        x: `+=${0.5 * vx.current}`,
        y: `+=${0.5 * vy.current}`,
      });
    }

    if (plane3.current) {
      gsap.set(plane3.current, {
        x: `+=${0.25 * vx.current}`,
        y: `+=${0.25 * vy.current}`,
      });
    }

    if (Math.abs(vx.current) < 0.01) vx.current = 0;
    if (Math.abs(vy.current) < 0.01) vy.current = 0;

    if (vx.current !== 0 || vy.current !== 0) {
      requestRef.current = requestAnimationFrame(animate);
    } else {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
        requestRef.current = null;
      }
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const { movementX, movementY } = e.nativeEvent;
    vx.current += 0.01 * movementX;
    vy.current += 0.01 * movementY;

    if (requestRef.current === null) {
      requestRef.current = requestAnimationFrame(animate);
    }
  };

  return (
    <>
      <section
        onMouseMove={handleMouseMove}
        className="h-[100vh] w-full overflow-hidden relative py-40 hidden md:block bg-black cursor-default z-0"
      >
        {/* Layer 1 - Brightness 0.7 */}
        <div ref={plane1} className="w-full h-full absolute inset-0 brightness-[0.7] pointer-events-none">
          <div className="absolute left-[80%] top-[40%] w-[360px] h-[520px] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/static/media/1.133h7o9uqe4~w.png"
              alt="image"
              fill
              className="object-cover"
              sizes="360px"
            />
          </div>
          <div className="absolute left-[5%] top-[65%] w-[400px] h-[260px] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/static/media/2.0b0vos8uz_5uu.png"
              alt="image"
              fill
              className="object-cover"
              sizes="400px"
            />
          </div>
          <div className="absolute left-[35%] top-0 w-[320px] h-[400px] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/static/media/7.0jae.1ez3qk9r.png"
              alt="image"
              fill
              className="object-cover"
              sizes="320px"
            />
          </div>
        </div>

        {/* Layer 2 - Brightness 0.6 */}
        <div ref={plane2} className="w-full h-full absolute inset-0 brightness-[0.6] pointer-events-none">
          <div className="absolute left-[5%] top-[10%] w-[480px] h-[400px] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/static/media/4.0z.p~yqlip74q.png"
              alt="image"
              fill
              className="object-cover"
              sizes="480px"
            />
          </div>
          <div className="absolute left-[80%] top-[5%] w-[320px] h-[480px] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/static/media/6.0~p5zu5tdtkv6.png"
              alt="image"
              fill
              className="object-cover"
              sizes="320px"
            />
          </div>
          <div className="absolute left-[60%] top-[50%] w-[420px] h-[360px] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/static/media/8.0g_~84xc0px7s.png"
              alt="image"
              fill
              className="object-cover"
              sizes="420px"
            />
          </div>
          <div className="absolute left-[40%] top-[28%] w-[420px] h-[360px] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/static/media/8.0g_~84xc0px7s.png"
              alt="image"
              fill
              className="object-cover"
              sizes="420px"
            />
          </div>
        </div>

        {/* Layer 3 - Brightness 0.5 */}
        <div ref={plane3} className="w-full h-full absolute inset-0 brightness-[0.5] pointer-events-none">
          <div className="absolute left-[60%] top-[2.5%] w-[280px] h-[400px] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/static/media/3.081p175_v662_.png"
              alt="image"
              fill
              className="object-cover"
              sizes="280px"
            />
          </div>
          <div className="absolute left-[40%] top-[65%] w-[320px] h-[400px] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/static/media/5.17lfzz4we1.1k.png"
              alt="image"
              fill
              className="object-cover"
              sizes="320px"
            />
          </div>
        </div>

        {/* Center Text Overlay */}
        <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px] h-full flex flex-col items-center justify-center pointer-events-none z-20">
          <h2 className="uppercase font-cabinetGrotesk leading-[0.8] text-white m-0 text-center text-7xl md:text-8xl lg:text-9xl font-medium tracking-tighter drop-shadow-2xl">
            And many more <br /> projects
          </h2>
        </div>
      </section>

      {/* Spacer matching original site */}
      <div className="hidden md:block h-[8rem] bg-black" />
    </>
  );
}
