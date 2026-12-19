import { newsItems } from '@/data/siteContent';
import { Calendar, Newspaper } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';

const News = () => {
  return (
    <section id="news" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="Updates"
          title="News & Insights"
          description="Updates on partnerships, projects, and advisory initiatives across our global network."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {newsItems.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-navy/10 rounded-2xl p-6 md:p-8 flex flex-col hover:shadow-md hover:border-accent/40 transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-navy bg-accent/30 px-3 py-1 rounded-full">
                  {item.category}
                </span>
                <Newspaper className="h-5 w-5 text-navy/25" />
              </div>
              <h3 className="text-lg font-semibold text-navy mb-3 leading-snug font-display">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-6">{item.excerpt}</p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mt-auto pt-4 border-t border-navy/10">
                <Calendar className="h-4 w-4" />
                <span>{item.date}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
