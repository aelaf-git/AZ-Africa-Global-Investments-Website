import { visionMission } from '@/data/siteContent';
import { Eye, Target } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';

const VisionMission = () => {
  return (
    <section id="vision-mission" className="py-24 bg-secondary/60">
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="Our direction"
          title="Vision & Mission"
          description="Guiding our commitment to partnerships, empowerment, and transformative investments across Africa and global markets."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="bg-white border border-navy/10 rounded-2xl p-8 md:p-12 animate-on-scroll shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-primary/15 rounded-2xl w-16 h-16 flex items-center justify-center mb-8 text-green-dark">
              <Eye className="h-8 w-8" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-navy">Our Vision</h3>
            <p className="text-muted-foreground text-lg leading-relaxed">{visionMission.vision}</p>
          </div>

          <div className="bg-navy border border-navy rounded-2xl p-8 md:p-12 animate-on-scroll shadow-xl text-white relative overflow-hidden">
            <div className="absolute -right-12 -top-12 w-48 h-48 bg-accent/20 rounded-full blur-3xl"></div>
            <div className="bg-white/10 rounded-2xl w-16 h-16 flex items-center justify-center mb-8 text-accent relative z-10">
              <Target className="h-8 w-8" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold mb-6 relative z-10 text-white">Our Mission</h3>
            <p className="text-white/90 text-lg leading-relaxed relative z-10">{visionMission.mission}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;
