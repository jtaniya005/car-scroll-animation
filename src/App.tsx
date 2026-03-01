import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function App() {

  const mainContainer = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLImageElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);

  const text = "WELCOME ITZFIZZ".split("");

  useGSAP(() => {

    const car = carRef.current;
    const trail = trailRef.current;

    if (!car || !trail) return;

    const carWidth = 200;
    const endX = window.innerWidth - carWidth;

    gsap.to(car, {

      x: endX,

      scrollTrigger: {
        trigger: mainContainer.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        pin: true
      },

      onUpdate: () => {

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

      }

    });

  }, { scope: mainContainer });

  return (

    <div ref={mainContainer} className="bg-slate-100 overflow-x-hidden">

      <section className="relative h-screen w-full flex items-center justify-center">

        {/* TOP STATS */}
        <div className="absolute top-[15%] w-full max-w-5xl flex justify-between px-10">
          <StatCard color="bg-[#e4ec5c]" percent="58%" text="Increase in pick up point use" />
          <StatCard color="bg-[#2d2d2d] text-white" percent="%" text="Increase in pick up point use" />
        </div>

        {/* GREEN ROAD */}
        <div className="w-full h-[220px] relative overflow-hidden">

          {/* GREEN STRIP */}
          <div
            ref={trailRef}
            className="absolute left-0 top-0 h-full bg-[#87e474]"
            style={{ width: 0 }}
          />

          {/* TEXT LETTERS */}
          <div className="absolute w-full text-center text-[70px] md:text-[140px] font-bold text-black top-[20px] flex justify-center gap-2">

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
            className="absolute left-0 z-10 w-[300px]"
            style={{
              top: "45%",
              transform: "translateY(-50%) rotate(-360deg)"
            }}
          />

        </div>

        {/* BOTTOM STATS */}
        <div className="absolute bottom-[15%] w-full max-w-5xl flex justify-between px-10">
          <StatCard color="bg-[#93d9f4]" percent="80%" text="Decreased in customer phone calls" />
          <StatCard color="bg-[#e07d4c]" percent="80%" text="Decreased in customer phone calls" />
        </div>

      </section>

      <section className="h-screen bg-white flex items-center justify-center">
        <p className="text-gray-400">Scroll back up to see the animation</p>
      </section>

    </div>
  );
}

function StatCard({ color, percent, text }: { color: string, percent: string, text: string }) {

  return (

    <div className={`stat-card ${color} p-6 rounded-md shadow-lg w-[260px]`}>

      <h2 className="text-4xl font-bold mb-2">{percent}</h2>

      <p className="text-sm leading-tight opacity-90">{text}</p>

    </div>

  );
}