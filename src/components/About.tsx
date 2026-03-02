import { useEffect, useRef } from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.reveal-item', 
        {
          y: 50,
          opacity: 0,
        },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
        }
      );
    }, sectionRef);

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      ctx.revert();
      clearTimeout(timer);
    };
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 reveal-item">
          About <span className="gradient-text">Me</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto reveal-item">
          Get to know more about my journey and passion for development
        </p>

        <div className="max-w-5xl mx-auto">
          <div className="glass rounded-2xl p-8 reveal-item">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Text Content - Left */}
              <div className="order-2 md:order-1">
                <p className="text-lg leading-relaxed mb-6">
                  I'm a passionate{' '}
                  <strong className="text-primary">MERN Stack Developer</strong>{' '}
                  focused on building scalable, high-performance, and responsive
                  web applications. With experience in real-world production
                  projects including e-commerce platforms, dashboards, and web
                  tools, I bring ideas to life through clean and efficient code.
                </p>
                <p className="text-lg leading-relaxed mb-8">
                  My strong emphasis on clean code architecture, performance
                  optimization, and continuous learning drives me to stay
                  updated with the latest technologies and best practices in the
                  industry.
                </p>

                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <span>Dhaka, Bangladesh</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <a
                      href="mailto:shuvoalshaied@gmail.com"
                      className="hover:text-primary transition-colors"
                    >
                      shuvoalshaied@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <a
                      href="tel:+8801306821895"
                      className="hover:text-primary transition-colors"
                    >
                      +8801306821895
                    </a>
                  </div>
                </div>
              </div>

              {/* Image - Right */}
              <div className="order-1 md:order-2 flex justify-center">
                <div className="relative">
                  {/* Orbiting Icons */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  >
                    {/* Node.js Icon */}
                    <div className="absolute w-12 h-12 bg-card rounded-full flex items-center justify-center border border-border icon-glow-node" style={{ transform: 'rotate(0deg) translateY(-145px) rotate(0deg)' }}>
                      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#83CD29]">
                        <path d="M12,2L4.5,6.3V15L12,19.3L19.5,15V6.3L12,2M12,4.1L17.5,7.3V14L12,17.2L6.5,14V7.3L12,4.1M13,9V14.5C13,15.3 12.3,16 11.5,16C10.7,16 10,15.3 10,14.5V11.5H11.5V14.5C11.5,14.8 11.7,15 12,15C12.3,15 12.5,14.8 12.5,14.5V9H13Z" />
                      </svg>
                    </div>
                    {/* React Icon */}
                    <div className="absolute w-12 h-12 bg-card rounded-full flex items-center justify-center border border-border icon-glow-react" style={{ transform: 'rotate(90deg) translateY(-145px) rotate(-90deg)' }}>
                      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#61DAFB]">
                        <path d="M12,2L4.5,6.3V15L12,19.3L19.5,15V6.3L12,2M12,4.1L17.5,7.3V14L12,17.2L6.5,14V7.3L12,4.1M13,9V14.5C13,15.3 12.3,16 11.5,16C10.7,16 10,15.3 10,14.5V11.5H11.5V14.5C11.5,14.8 11.7,15 12,15C12.3,15 12.5,14.8 12.5,14.5V9H13Z" />
                      </svg>
                    </div>
                    {/* Express.js Icon */}
                    <div className="absolute w-12 h-12 bg-card rounded-full flex items-center justify-center border border-border icon-glow-express" style={{ transform: 'rotate(180deg) translateY(-145px) rotate(-180deg)' }}>
                      <span className="text-[10px] font-bold text-foreground">EX</span>
                    </div>
                    {/* Next.js Icon */}
                    <div className="absolute w-12 h-12 bg-card rounded-full flex items-center justify-center border border-border icon-glow-next" style={{ transform: 'rotate(270deg) translateY(-145px) rotate(-270deg)' }}>
                      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                        <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm6.757 18.577l-4.225-5.383-1.072 1.096v4.287h-1.614v-9.577h1.614v4.067l3.963-5.318h2.046l-4.524 6.065 4.885 6.223h-2.073zm-8.875-9.577v9.577h-1.615v-9.577h1.615z" />
                      </svg>
                    </div>
                  </motion.div>

                  {/* Main Image Container */}
                  <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center overflow-hidden border-2 border-primary/20 profile-glow relative z-10 transition-all duration-500 hover:scale-105">
                    <img
                      src="https://i.ibb.co.com/Z6416b2h/shuvo.jpg"
                      alt="Shuvo Alshaied"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  
                  {/* Decorative elements */}
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl animate-pulse" />
                  <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/5 rounded-full blur-3xl animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
