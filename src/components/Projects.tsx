import { useEffect, useRef } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'Sapiens io',
    subtitle: 'Digital Life Lessons Platform',
    description:
      'A life lessons platform for creating, sharing, and discovering personal growth insights. Includes public & premium content, Stripe lifetime upgrade, user and admin dashboards, secure authentication, and community engagement.',
    techStack: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'DaisyUI',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Stripe',
      'Firebase Auth',
      'TanStack Query',
    ],
    links: {
      githubClient:
        'https://github.com/wp-shuvo/Sapiens.io-Digital-Life-Lessons-website-client',
      githubServer:
        'https://github.com/wp-shuvo/Sapiens.io-Digital-Life-Lessons-website-Server',
      live: 'https://sapiens-io.vercel.app/',
    },
    imageUrl: 'https://i.ibb.co.com/20HRSyS4/image.png',
  },
  {
    title: 'Zap Shift',
    subtitle: 'Courier Management Web App',
    description:
      'A nationwide courier platform with parcel booking, tracking, automated pricing, and real-time updates. Features role-based dashboards for users, admins, and riders, supporting all 64 districts.',
    techStack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Tailwind CSS',
      'Firebase',
      'Axios',
      'JWT',
      'DaisyUI',
    ],
    links: {
      githubClient: 'https://github.com/wp-shuvo/ZapShift-Website-Client',
      githubServer: 'https://github.com/wp-shuvo/ZapShift-Website-Server',
      live: 'https://zapshift-ten.vercel.app/',
    },
    imageUrl: 'https://i.ibb.co.com/q3VSxjPs/image.png',
  },
  {
    title: 'WarmPaws',
    subtitle: 'Pet Care Platform',
    description:
      'A winter-focused pet care website offering seasonal tips, vet consultations, and a service marketplace for grooming, clothing, and wellness.',
    techStack: [
      'React.js',
      'Tailwind CSS',
      'Animate.css',
      'React Router',
      'Firebase',
      'React Icons',
      'Swiper.js',
      'Node.js',
    ],
    links: {
      github: 'https://github.com/wp-shuvo/WarmPaws-Pet-Care',
      live: 'https://warm-paws-pet-care.vercel.app/',
    },
    imageUrl: 'https://i.ibb.co.com/F4J5XM5y/image.png',
  },
];

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.project-card', 
        {
          y: 60,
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
          ease: 'power4.out',
        }
      );
    }, sectionRef);

    // Refresh ScrollTrigger after a short delay to ensure layout is ready
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      ctx.revert();
      clearTimeout(timer);
    };
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
          Some of my recent work that showcases my skills and experience
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map(project => (
            <Card
              key={project.title}
              className="glass overflow-hidden hover:border-primary/50 transition-all hover:-translate-y-1 project-card min-h-[400px] flex flex-col"
            >
              <div className="h-48 gradient-bg flex items-center justify-center relative overflow-hidden group flex-shrink-0">
                <img
                  className="h-48 w-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                  src={project.imageUrl}
                  alt={project.title}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=60';
                  }}
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                   <Button variant="secondary" size="sm" asChild>
                     <a href={project.links.live} target="_blank" rel="noopener noreferrer">View Live</a>
                   </Button>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{project.title}</CardTitle>
                <CardDescription className="text-primary font-medium">
                  {project.subtitle}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 5).map(tech => (
                    <Badge key={tech} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                  {project.techStack.length > 5 && (
                    <Badge variant="outline" className="text-xs">
                      +{project.techStack.length - 5}
                    </Badge>
                  )}
                </div>
              </CardContent>
              <CardFooter className="flex flex-wrap gap-2">
                {project.links.githubClient && (
                  <Button asChild variant="outline" size="sm">
                    <a
                      href={project.links.githubClient}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-4 w-4 mr-1" />
                      Client
                    </a>
                  </Button>
                )}
                {project.links.githubServer && (
                  <Button asChild variant="outline" size="sm">
                    <a
                      href={project.links.githubServer}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-4 w-4 mr-1" />
                      Server
                    </a>
                  </Button>
                )}
                {project.links.github && (
                  <Button asChild variant="outline" size="sm">
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-4 w-4 mr-1" />
                      GitHub
                    </a>
                  </Button>
                )}
                <Button
                  asChild
                  size="sm"
                  className="gradient-bg hover:opacity-90"
                >
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4 mr-1" />
                    Live
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
