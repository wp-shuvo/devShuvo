import { useEffect, useRef } from 'react';
import { GraduationCap, BookOpen, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Education() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.edu-card', 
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
    <section id="education" ref={sectionRef} className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Education & <span className="gradient-text">Courses</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
          My academic background and professional development
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Education */}
          <Card className="glass hover:border-primary/50 transition-colors edu-card">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-primary/10">
                  <GraduationCap className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Education</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <h3 className="font-semibold text-lg mb-2">
                Diploma in Engineering
              </h3>
              <p className="text-primary font-medium mb-2">
                Computer Science & Technology
              </p>
              <p className="text-muted-foreground mb-3">
                Rangpur Polytechnic Institute
              </p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>2022 – 2025</span>
              </div>
            </CardContent>
          </Card>

          {/* Courses */}
          <Card className="glass hover:border-primary/50 transition-colors edu-card">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-primary/10">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Courses</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <h3 className="font-semibold text-lg mb-2">
                Complete Web Development Course
              </h3>
              <p className="text-primary font-medium mb-2">by Jhankar Mahbub</p>
              <p className="text-muted-foreground mb-3">Programming Hero</p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>6 Months Duration</span>
              </div>
            </CardContent>
          </Card>
          {/* Courses 2 */}
          <Card className="glass hover:border-primary/50 transition-colors edu-card">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-primary/10">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Courses</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <h3 className="font-semibold text-lg mb-2">
                Industrial Attachment in MERN Stack Developer
              </h3>
              {/* <p className="text-primary font-medium mb-2">by Jhankar Mahbub</p> */}
              <p className="text-muted-foreground mb-3">Bdcalling Academy</p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>3 Months Duration</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
