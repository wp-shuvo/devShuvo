import { useEffect, useRef } from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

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
                  <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center overflow-hidden border-2 border-primary/20">
                    <img
                      src="https://i.ibb.co.com/Z6416b2h/shuvo.jpg"
                      alt="Shuvo Alshaied"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  {/* Decorative elements */}
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
                  <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
