import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function App() {

  const mainContainer = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLImageElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);
  const card4Ref = useRef<HTMLDivElement>(null);

  const text = "WELCOME ITZFIZZ".split("");

  useGSAP(() => {

    const car = carRef.current;
    const trail = trailRef.current;

    if (!car || !trail) return;

    const carWidth = 200;
    const endX = window.innerWidth - carWidth;

    // Set initial opacity for cards
    gsap.set([card1Ref.current, card2Ref.current, card3Ref.current, card4Ref.current], {
      opacity: 0,
      y: 20
    });

    gsap.to(car, {

      x: endX,

      scrollTrigger: {
        trigger: mainContainer.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        pin: true,
        onUpdate: (self) => {
          const progress = self.progress;

          const carX = (gsap.getProperty(car, "x") as number) + carWidth / 2;

          // GREEN STRIP WIDTH
          gsap.set(trail, {
            width: carX
          });

          // LETTER REVEAL
          lettersRef.current.forEach((letter) => {

            if (!letter) return;

            const rect = letter.getBoundingClientRect();
            const letterX = rect.left;

            if (carX >= letterX) {
              letter.style.opacity = "1";
            } else {
              letter.style.opacity = "0";
            }

          });

          // CARD REVEALS BASED ON SCROLL PROGRESS
          // Card 1 - appears at 25%
          if (progress >= 0.25 && card1Ref.current) {
            gsap.to(card1Ref.current, {
              opacity: 1,
              y: 0,
              duration: 0.3
            });
          } else if (progress < 0.25 && card1Ref.current) {
            gsap.to(card1Ref.current, {
              opacity: 0,
              y: 20,
              duration: 0.3
            });
          }

          // Card 2 - appears at 50%
          if (progress >= 0.5 && card2Ref.current) {
            gsap.to(card2Ref.current, {
              opacity: 1,
              y: 0,
              duration: 0.3
            });
          } else if (progress < 0.5 && card2Ref.current) {
            gsap.to(card2Ref.current, {
              opacity: 0,
              y: 20,
              duration: 0.3
            });
          }

          // Card 3 - appears at 75%
          if (progress >= 0.75 && card3Ref.current) {
            gsap.to(card3Ref.current, {
              opacity: 1,
              y: 0,
              duration: 0.3
            });
          } else if (progress < 0.75 && card3Ref.current) {
            gsap.to(card3Ref.current, {
              opacity: 0,
              y: 20,
              duration: 0.3
            });
          }

          // Card 4 - appears at 100%
          if (progress >= 0.95 && card4Ref.current) {
            gsap.to(card4Ref.current, {
              opacity: 1,
              y: 0,
              duration: 0.3
            });
          } else if (progress < 0.95 && card4Ref.current) {
            gsap.to(card4Ref.current, {
              opacity: 0,
              y: 20,
              duration: 0.3
            });
          }
        }
      }

    });

  }, { scope: mainContainer });

  return (

    <div ref={mainContainer} className="bg-slate-100 h-[100vh] overflow-x-hidden">

      <section className="relative w-full h-screen flex items-center justify-center">

        {/* TOP STATS */}
        <div className="absolute top-[15%] w-full max-w-5xl flex justify-between px-10">
          <StatCard ref={card1Ref} color="bg-[#e4ec5c]" percent="58%" text="Increase in pick up point use" />
          <StatCard ref={card2Ref} color="bg-[#225bd8] text-white" percent="67%" text="Increase in pick up point use" />
        </div>

        {/* GREEN ROAD */}
        <div className="w-full h-[200px] relative overflow-hidden">

          {/* GREEN STRIP */}
          <div
            ref={trailRef}
            className="absolute left-0 top-0 h-full bg-[#87e474]"
            style={{ width: 0 }}
          />

          {/* TEXT LETTERS */}
          <div className="absolute w-full text-[70px] md:text-[140px] font-bold text-black top-[20px] flex justify-center gap-2">

            {text.map((char, i) => (
              <span
                key={i}
                ref={(el) => (lettersRef.current[i] = el)}
                style={{ opacity: 0 }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}

          </div>

          {/* CAR */}
          <img
            ref={carRef}
            src="/car.png"
            alt="car"
            className="absolute left-0 z-10 h-[200px] w-auto"
            style={{
              top: "50%",
              transform: "translateY(-50%)"
            }}
          />

        </div>

        {/* BOTTOM STATS */}
        <div className="absolute bottom-[15%] w-full max-w-5xl flex justify-between px-10">
          <StatCard ref={card3Ref} color="bg-[#93d9f4]" percent="80%" text="Decreased in customer phone calls" />
          <StatCard ref={card4Ref} color="bg-[#e07d4c]" percent="92%" text="Decreased in customer phone calls" />
        </div>

      </section>

    </div>
  );
}

const StatCard = React.forwardRef<HTMLDivElement, { color: string, percent: string, text: string }>(
  ({ color, percent, text }, ref) => {
    return (
      <div 
        ref={ref} 
        className={`stat-card ${color} p-8 rounded-2xl shadow-2xl w-[280px] 
                    transform transition-all duration-300 hover:scale-105 hover:shadow-3xl
                    border-2 border-opacity-20 border-black backdrop-blur-sm `}
      >
        <h2 className="text-5xl font-extrabold mb-3 tracking-tight">{percent}</h2>
        <p className="text-base leading-snug opacity-80 font-medium">{text}</p>
      </div>
    );
  }
);