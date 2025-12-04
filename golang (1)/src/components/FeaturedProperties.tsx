import { Star, MapPin, Users, Bed, Bath } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";

interface FeaturedPropertiesProps {
  onViewProperty?: (propertyId: string) => void;
}

export function FeaturedProperties({ onViewProperty }: FeaturedPropertiesProps) {
  const { t } = useLanguage();

  const properties = [
    {
      id: "1",
      image:
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnR8ZW58MXx8fHwxNzY0NzkyMjk0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Modern Apartment in City Center",
      location: "Moscow, Central District",
      price: "5,500",
      rating: 4.9,
      reviews: 124,
      beds: 2,
      guests: 4,
      type: "Apartment",
      featured: true,
    },
    {
      id: "2",
      image:
        "https://images.unsplash.com/photo-1706808849780-7a04fbac83ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3VzZSUyMGV4dGVyaW9yfGVufDF8fHx8MTc2MzA1NTg5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Luxury House with Pool",
      location: "St. Petersburg, Primorsky",
      price: "12,000",
      rating: 5.0,
      reviews: 87,
      beds: 4,
      guests: 8,
      type: "House",
      featured: true,
    },
    {
      id: "3",
      image:
        "https://images.unsplash.com/photo-1616418928117-4e6d19be2df1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwYmVkcm9vbSUyMHJvb218ZW58MXx8fHwxNzYzMTE1MTAwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Cozy Room for Students",
      location: "Kazan, Vakhitovsky District",
      price: "1,800",
      rating: 4.7,
      reviews: 56,
      beds: 1,
      guests: 1,
      type: "Room",
      featured: false,
    },
    {
      id: "4",
      image:
        "https://images.unsplash.com/photo-1558778909-1d4ea850da7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwYXBhcnRtZW50JTIwdmlld3xlbnwxfHx8fDE3NjMwNjcxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "City View Apartment",
      location: "Yekaterinburg, Center",
      price: "4,200",
      rating: 4.8,
      reviews: 93,
      beds: 3,
      guests: 6,
      type: "Apartment",
      featured: true,
    },
    {
      id: "5",
      image:
        "https://images.unsplash.com/photo-1610177534644-34d881503b83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVuJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzYzMDQ1MDM5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Modern Kitchen Studio",
      location: "Novosibirsk, Zaeltsovsky",
      price: "3,500",
      rating: 4.6,
      reviews: 41,
      beds: 1,
      guests: 2,
      type: "Apartment",
      featured: false,
    },
    {
      id: "6",
      image:
        "https://images.unsplash.com/photo-1746410848482-018121ed7b4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjBsaXZpbmclMjByb29tfGVufDF8fHx8MTc2MzExNTEwMnww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Spacious Luxury Living Room",
      location: "Sochi, Central",
      price: "8,900",
      rating: 4.9,
      reviews: 112,
      beds: 3,
      guests: 5,
      type: "Apartment",
      featured: true,
    },
  ];

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl text-slate-900 mb-3">
              {t("featured.title")}
            </h2>
            <p className="text-slate-600 max-w-2xl">
              {t("featured.subtitle")}
            </p>
          </div>
          <Button variant="outline" size="lg">
            {t("common.viewAll")}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card
                className="group overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
                onClick={() => onViewProperty?.(property.id)}
              >
                <Badge className="absolute top-3 left-3 bg-white/90 text-blue-600 z-10">
                  Featured
                </Badge>
                <div className="aspect-[4/3] overflow-hidden rounded-t-xl">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-slate-900 line-clamp-1">
                      {property.title}
                    </h3>
                    <div className="flex items-center gap-1 text-yellow-500 shrink-0 ml-2">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="text-slate-900">{property.rating}</span>
                    </div>
                  </div>

                  <div className="flex items-center text-slate-600 mb-4">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="text-sm line-clamp-1">{property.location}</span>
                  </div>

                  <div className="flex items-center gap-4 mb-4 pb-4 border-b border-slate-100">
                    <div className="flex items-center gap-1 text-slate-600">
                      <Bed className="h-4 w-4" />
                      <span className="text-sm">{property.beds} {t("featured.bedrooms")}</span>
                    </div>
                    <div className="flex items-center gap-1 text-slate-600">
                      <Users className="h-4 w-4" />
                      <span className="text-sm">{property.guests} guests</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl text-slate-900">
                        ${property.price}
                      </span>
                      <span className="text-slate-600 ml-1">{t("featured.perMonth")}</span>
                    </div>
                    <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600">
                      {t("propertyDetails.bookNow")}
                    </Button>
                  </div>

                  <div className="text-sm text-slate-500 mt-2">
                    {property.reviews} {t("propertyDetails.reviews")}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}