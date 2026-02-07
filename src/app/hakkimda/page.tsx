import type { Metadata } from "next";
import { Compass, MapPin, Camera, Pen } from "lucide-react";
import { UI_TEXT } from "@/lib/constants";

export const metadata: Metadata = {
  title: UI_TEXT.about,
};

export default function HakkimdaPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-serif text-3xl font-bold text-stone-900 mb-8">
          {UI_TEXT.about}
        </h1>

        <div className="prose prose-stone prose-lg max-w-none">
          <p className="text-lg text-stone-600 leading-relaxed">
            Merhaba! Gezgin Notları&apos;na hoş geldiniz. Bu blog, seyahat
            tutkumu ve keşiflerimi paylaştığım kişisel bir alandır.
          </p>

          <p>
            Türkiye&apos;nin eşsiz güzelliklerinden dünyanın dört bir yanındaki
            gizli cennetlere, her yolculuk yeni bir hikaye, yeni bir deneyim
            demek. Burada gezi rotalarımı, fotoğraflarımı ve yerel lezzetleri
            keşfetme maceralarımı bulacaksınız.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8 not-prose">
            {[
              {
                icon: MapPin,
                title: "Gezi Yazıları",
                desc: "Detaylı rota bilgileri ve pratik ipuçları",
              },
              {
                icon: Camera,
                title: "Fotoğraf Galerileri",
                desc: "Her geziden en güzel kareler",
              },
              {
                icon: Compass,
                title: "İnteraktif Harita",
                desc: "Gezdiğim yerleri haritada keşfet",
              },
              {
                icon: Pen,
                title: "Yerel Lezzetler",
                desc: "Her şehrin en iyi tatları",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl p-5 border border-stone-200"
              >
                <item.icon className="w-8 h-8 text-terracotta mb-3" />
                <h3 className="font-serif font-bold text-stone-900 mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-stone-500">{item.desc}</p>
              </div>
            ))}
          </div>

          <p>
            İletişim veya iş birliği için sosyal medya hesaplarımdan bana
            ulaşabilirsiniz. İyi okumalar ve keyifli yolculuklar!
          </p>
        </div>
      </div>
    </div>
  );
}
