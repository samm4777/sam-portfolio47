import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Download, 
  Coffee, Zap, FileCode2, Database, Layout, 
  GitBranch, Terminal, Box, Network, Cpu, 
  PenTool, Eye, CheckSquare, FileText 
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const row1Skills = [
  { name: 'Java', icon: Coffee },
  { name: 'Go', icon: Zap },
  { name: 'C++', icon: FileCode2 },
  { name: 'SQL', icon: Database },
  { name: 'HTML & CSS', icon: Layout },
  { name: 'Git', icon: GitBranch },
  { name: 'Linux', icon: Terminal },
];

const row2Skills = [
  { name: 'Docker (basics)', icon: Box },
  { name: 'REST APIs', icon: Network },
  { name: 'Concurrent systems', icon: Cpu },
  { name: 'UI prototyping', icon: PenTool },
  { name: 'Accessibility', icon: Eye },
  { name: 'Code reviews', icon: CheckSquare },
  { name: 'Technical writing', icon: FileText },
];

export default function Capabilities() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(headingRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
            end: 'top 55%',
            scrub: true,
          }
        }
      );

      // Slider animation
      gsap.fromTo(sliderRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sliderRef.current,
            start: 'top 85%',
            end: 'top 60%',
            scrub: true,
          }
        }
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      className="relative bg-[#070B0C] py-[10vh] z-40 overflow-hidden"
    >
      {/* Heading */}
      <div ref={headingRef} className="px-[7vw] mb-[8vh]">
        <h2 className="text-[clamp(34px,8vw,64px)] md:text-[clamp(34px,4.2vw,64px)] font-bold tracking-[-0.02em] mb-3">
          CAPA<span className="text-[#B6FF2E]">BILITIES</span>
        </h2>
        <p className="text-[#A8B0B3] text-[clamp(14px,4vw,16px)] md:text-[clamp(14px,1.1vw,16px)] leading-[1.6] max-w-[86vw] md:max-w-[44vw]">
          A practical stack built for real products—performance, clarity, and maintainability.
        </p>
      </div>

      {/* Skills Slider */}
      <div ref={sliderRef} className="flex flex-col gap-6 mb-12">
        {/* Row 1 */}
        <div className="flex overflow-hidden w-full">
          <div className="flex gap-6 animate-marquee-left whitespace-nowrap shrink-0 px-3">
            {[...row1Skills, ...row1Skills, ...row1Skills, ...row1Skills].map((skill, index) => (
              <div
                key={`${skill.name}-${index}`}
                className="flex items-center gap-3 px-6 py-4 rounded-2xl border border-hairline bg-[#0B1215]/50 backdrop-blur-sm"
              >
                <skill.icon className="w-6 h-6 text-[#B6FF2E]" />
                <span className="text-lg font-medium text-[#F2F2F2]">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 */}
        <div className="flex overflow-hidden w-full">
          <div className="flex gap-6 animate-marquee-right whitespace-nowrap shrink-0 px-3">
            {[...row2Skills, ...row2Skills, ...row2Skills, ...row2Skills].map((skill, index) => (
              <div
                key={`${skill.name}-${index}`}
                className="flex items-center gap-3 px-6 py-4 rounded-2xl border border-hairline bg-[#0B1215]/50 backdrop-blur-sm"
              >
                <skill.icon className="w-6 h-6 text-[#B6FF2E]" />
                <span className="text-lg font-medium text-[#F2F2F2]">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="px-[7vw]">
        <a
          href="/CV.pdf"
          download="Sameer_Saleem_CV.pdf"
          className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#B6FF2E] text-[#B6FF2E] text-sm font-medium btn-pill hover:bg-[#B6FF2E] hover:text-[#070B0C] transition-colors"
        >
          <Download className="w-4 h-4" />
          Download resume
        </a>
      </div>
    </section>
  );
}