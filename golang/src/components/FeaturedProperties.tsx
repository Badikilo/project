import { Heart, MapPin, Star, Users, Bed } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";

const properties = [
  {
    id: 1,
    title: "Modern Apartment in City Center",
    location: "Moscow, Central District",
    price: "5,500",
    rating: 4.9,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1594873604892-b599f847e859?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjMwNDMzMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    beds: 2,
    guests: 4,
    type: "Apartment",
    featured: true,
  },
  {
    id: 2,
    title: "Luxury House with Pool",
    location: "St. Petersburg, Primorsky",
    price: "12,000",
    rating: 5.0,
    reviews: 87,
    image: "https://images.unsplash.com/photo-1706808849780-7a04fbac83ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3VzZSUyMGV4dGVyaW9yfGVufDF8fHx8MTc2MzA1NTg5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    beds: 4,
    guests: 8,
    type: "House",
    featured: true,
  },
  {
    id: 3,
    title: "Cozy Room for Students",
    location: "Kazan, Vakhitovsky District",
    price: "1,800",
    rating: 4.7,
    reviews: 56,
    image: "https://images.unsplash.com/photo-1616418928117-4e6d19be2df1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwYmVkcm9vbSUyMHJvb218ZW58MXx8fHwxNzYzMTE1MTAwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    beds: 1,
    guests: 1,
    type: "Room",
    featured: false,
  },
  {
    id: 4,
    title: "City View Apartment",
    location: "Yekaterinburg, Center",
    price: "4,200",
    rating: 4.8,
    reviews: 93,
    image: "https://images.unsplash.com/photo-1558778909-1d4ea850da7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwYXBhcnRtZW50JTIwdmlld3xlbnwxfHx8fDE3NjMwNjcxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    beds: 3,
    guests: 6,
    type: "Apartment",
    featured: true,
  },
  {
    id: 5,
    title: "Modern Kitchen Studio",
    location: "Novosibirsk, Zaeltsovsky",
    price: "3,500",
    rating: 4.6,
    reviews: 41,
    image: "https://images.unsplash.com/photo-1610177534644-34d881503b83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVuJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzYzMDQ1MDM5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    beds: 1,
    guests: 2,
    type: "Apartment",
    featured: false,
  },
  {
    id: 6,
    title: "Spacious Luxury Living Room",
    location: "Sochi, Central",
    price: "8,900",
    rating: 4.9,
    reviews: 112,
    image: "https://images.unsplash.com/photo-1746410848482-018121ed7b4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjBsaXZpbmclMjByb29tfGVufDF8fHx8MTc2MzExNTEwMnww&ixlib=rb-4.1.0&q=80&w=1080",
    beds: 3,
    guests: 5,
    type: "Apartment",
    featured: true,
  },
];

export function FeaturedProperties() {
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl text-slate-900 mb-3">
              Featured Properties
            </h2>
            <p className="text-slate-600 max-w-2xl">
              Discover the best rental properties from verified landlords
            </p>
          </div>
          <Button variant="outline" size="lg">
            View All
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property) => (
            <Card
              key={property.id}
              className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-0 shadow-md"
            >
              <div className="relative overflow-hidden">
                <ImageWithFallback
                  src={property.image}
                  alt={property.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {property.featured && (
                  <Badge className="absolute top-4 left-4 bg-gradient-to-r from-yellow-400 to-orange-500 border-0">
                    Featured
                  </Badge>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  className={`absolute top-4 right-4 rounded-full bg-white/90 hover:bg-white transition-colors ${
                    favorites.includes(property.id) ? "text-red-500" : "text-slate-600"
                  }`}
                  onClick={() => toggleFavorite(property.id)}
                >
                  <Heart
                    className={`h-5 w-5 ${
                      favorites.includes(property.id) ? "fill-current" : ""
                    }`}
                  />
                </Button>
                <Badge className="absolute bottom-4 right-4 bg-blue-600 hover:bg-blue-700">
                  {property.type}
                </Badge>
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
                    <span className="text-sm">{property.beds} beds</span>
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
                    <span className="text-slate-600 ml-1">/night</span>
                  </div>
                  <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600">
                    Book Now
                  </Button>
                </div>

                <div className="text-sm text-slate-500 mt-2">
                  {property.reviews} reviews
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}