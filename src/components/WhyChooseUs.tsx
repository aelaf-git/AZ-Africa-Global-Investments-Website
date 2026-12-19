import { whyChooseUs } from '@/data/siteContent';
import SectionHeader from '@/components/SectionHeader';

const WhyChooseUs = () => {
  return (
    <section id="why-choose-us" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="Why AZ Africa"
          title="Why Choose AZ Africa"
          description="A trusted partner for governments, institutions, and investors seeking transformative impact."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {whyChooseUs.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white border border-navy/10 rounded-2xl p-8 animate-on-scroll shadow-sm hover:shadow-md hover:border-accent/50 transition-all lg:last:col-span-1"
              >
                <div className="rounded-xl w-12 h-12 flex items-center justify-center mb-6 bg-primary/15 text-green-dark">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-navy font-display">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
