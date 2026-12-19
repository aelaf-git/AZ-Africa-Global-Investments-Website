import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { serviceCategories } from '@/data/siteContent';
import SectionHeader from '@/components/SectionHeader';
import OptimizedImage from '@/components/OptimizedImage';

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="What we do"
          title="Our Services"
          description="Comprehensive advisory, consulting, and investment facilitation across nine strategic service areas."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {serviceCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card
                key={category.id}
                className="overflow-hidden border-navy/10 bg-white hover:shadow-xl hover:shadow-navy/10 transition-all duration-300 group animate-on-scroll flex flex-col rounded-2xl"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-navy/5">
                  <OptimizedImage
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    width={1200}
                    height={675}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/55 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 rounded-lg bg-white/95 backdrop-blur-sm p-2 shadow-sm">
                    <Icon className="h-5 w-5 text-green-dark" aria-hidden />
                  </div>
                </div>

                <CardHeader className="pb-2">
                  <CardTitle className="text-lg md:text-xl leading-snug text-navy font-display">
                    {category.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {category.summary}
                  </CardDescription>
                </CardHeader>

                <CardContent className="flex-1 pt-0">
                  <ul className="space-y-2">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2 text-sm text-muted-foreground leading-relaxed"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
