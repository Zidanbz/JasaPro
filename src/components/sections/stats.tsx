import { Users, Briefcase, Smile } from 'lucide-react';

const stats = [
  {
    icon: Users,
    value: '1.200+',
    label: 'Klien Puas',
    description: 'Kami telah membantu lebih dari seribu bisnis untuk tumbuh dan berkembang.'
  },
  {
    icon: Briefcase,
    value: '50+',
    label: 'Layanan Tersedia',
    description: 'Berbagai solusi bisnis siap membantu operasional usaha Anda.'
  },
  {
    icon: Smile,
    value: '98%',
    label: 'Tingkat Kepuasan',
    description: 'Prioritas utama kami adalah kepuasan dan kesuksesan klien.'
  },
];

export default function Stats() {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center flex flex-col items-center">
              <div className="mb-4 bg-primary/10 text-primary p-3 rounded-full">
                <stat.icon className="w-8 h-8" />
              </div>
              <h3 className="text-4xl font-bold">{stat.value}</h3>
              <p className="text-lg font-semibold mt-1">{stat.label}</p>
              <p className="text-muted-foreground mt-2 max-w-xs">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
