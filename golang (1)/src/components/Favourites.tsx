import { useState } from "react";
import {
  Heart, MapPin, Star, Users, Home as HomeIcon, Bed, Bath,
  Filter, SlidersHorizontal, Trash2, Share2, Calendar
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { motion, AnimatePresence } from "motion/react";
import { Alert, AlertDescription } from "./ui/alert";
import { useLanguage } from "../context/LanguageContext";

interface FavouritesProps {
  onBack?: () => void;
  onViewProperty?: (propertyId: string) => void;
  onBookNow?: (propertyId: string) => void;
}

interface Property {
  id: number;
  title: string;
  location: string;
  image: string;
  price: number;
  rating: number;
  reviews: number;
  bedrooms: number;
  bathrooms: number;
  guests: number;
  type: string;
  amenities: string[];
  available: boolean;
  savedDate: string;
}

export function Favourites({ onBack, onViewProperty, onBookNow }: FavouritesProps) {
  const [sortBy, setSortBy] = useState("recent");
  const [filterType, setFilterType] = useState("all");
  const [favorites, setFavorites] = useState<Property[]>([
    {
      id: 1,
      title: "Luxury Penthouse Downtown",
      location: "San Francisco, CA",
      image: "https://images.unsplash.com/photo-1762732793012-8bdab3af00b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW50aG91c2UlMjBhcGFydG1lbnQlMjBsdXh1cnl8ZW58MXx8fHwxNzY0ODU5OTk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      price: 320,
      rating: 4.9,
      reviews: 156,
      bedrooms: 3,
      bathrooms: 2,
      guests: 6,
      type: "apartment",
      amenities: ["WiFi", "Pool", "Gym", "Parking"],
      available: true,
      savedDate: "2024-12-01"
    },
    {
      id: 2,
      title: "Charming Seaside Cottage",
      location: "Malibu, CA",
      image: "https://images.unsplash.com/photo-1606312317257-462eb04318dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFzaWRlJTIwY290dGFnZSUyMGhvbWV8ZW58MXx8fHwxNzY0ODU5OTk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      price: 280,
      rating: 4.8,
      reviews: 92,
      bedrooms: 2,
      bathrooms: 2,
      guests: 4,
      type: "house",
      amenities: ["WiFi", "Ocean View", "Kitchen", "Parking"],
      available: true,
      savedDate: "2024-11-28"
    },
    {
      id: 3,
      title: "Modern Loft in Arts District",
      location: "Los Angeles, CA",
      image: "https://images.unsplash.com/photo-1609263565111-a9706f2503b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb3dudG93biUyMGxvZnQlMjBhcGFydG1lbnR8ZW58MXx8fHwxNzY0ODYwMDAxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      price: 195,
      rating: 4.7,
      reviews: 78,
      bedrooms: 2,
      bathrooms: 1,
      guests: 4,
      type: "loft",
      amenities: ["WiFi", "Kitchen", "AC", "Workspace"],
      available: true,
      savedDate: "2024-11-25"
    },
    {
      id: 4,
      title: "Elegant Country Villa",
      location: "Napa Valley, CA",
      image: "https://images.unsplash.com/photo-1661911868137-0bd9717ff368?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VudHJ5JTIwdmlsbGElMjBob3VzZXxlbnwxfHx8fDE3NjQ4NTk5OTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      price: 425,
      rating: 5.0,
      reviews: 143,
      bedrooms: 4,
      bathrooms: 3,
      guests: 8,
      type: "villa",
      amenities: ["WiFi", "Pool", "Garden", "Kitchen", "Fireplace"],
      available: false,
      savedDate: "2024-11-20"
    },
    {
      id: 5,
      title: "Cozy Studio Apartment",
      location: "Austin, TX",
      image: "https://images.unsplash.com/photo-1594873604892-b599f847e859?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjQ3OTIyOTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      price: 125,
      rating: 4.6,
      reviews: 54,
      bedrooms: 1,
      bathrooms: 1,
      guests: 2,
      type: "studio",
      amenities: ["WiFi", "Kitchen", "AC"],
      available: true,
      savedDate: "2024-11-15"
    },
    {
      id: 6,
      title: "Spacious Family Home",
      location: "Seattle, WA",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400",
      price: 245,
      rating: 4.8,
      reviews: 108,
      bedrooms: 3,
      bathrooms: 2,
      guests: 6,
      type: "house",
      amenities: ["WiFi", "Kitchen", "Parking", "Garden"],
      available: true,
      savedDate: "2024-11-10"
    },
    {
      id: 7,
      title: "Beachfront Villa Paradise",
      location: "Miami Beach, FL",
      image: "https://images.unsplash.com/photo-1608421314867-25b1b7d509de?w=400",
      price: 580,
      rating: 4.9,
      reviews: 187,
      bedrooms: 5,
      bathrooms: 4,
      guests: 10,
      type: "villa",
      amenities: ["WiFi", "Pool", "Beach Access", "Kitchen"],
      available: true,
      savedDate: "2024-11-05"
    },
    {
      id: 8,
      title: "Urban Apartment with Views",
      location: "Chicago, IL",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400",
      price: 175,
      rating: 4.5,
      reviews: 65,
      bedrooms: 2,
      bathrooms: 1,
      guests: 4,
      type: "apartment",
      amenities: ["WiFi", "AC", "Parking"],
      available: true,
      savedDate: "2024-11-01"
    }
  ]);

  const removeFavorite = (id: number) => {
    setFavorites(favorites.filter(fav => fav.id !== id));
  };

  const getFilteredAndSortedFavorites = () => {
    let filtered = favorites;

    // Filter by type
    if (filterType !== "all") {
      filtered = filtered.filter(fav => fav.type === filterType);
    }

    // Sort
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        case "recent":
        default:
          return new Date(b.savedDate).getTime() - new Date(a.savedDate).getTime();
      }
    });

    return sorted;
  };

  const filteredFavorites = getFilteredAndSortedFavorites();

  const { t } = useLanguage();

  const propertyTypes = [
    { value: "all", label: t('favourites.all') },
    { value: "apartment", label: t('favourites.apartment') },
    { value: "house", label: t('favourites.house') },
    { value: "villa", label: t('favourites.villa') },
    { value: "studio", label: t('favourites.studio') },
    { value: "loft", label: t('favourites.loft') }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Back Button */}
        {onBack && (
          <Button variant="ghost" onClick={onBack} className="mb-6">
            ← {t('favourites.backToHome')}
          </Button>
        )}

        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-slate-900 mb-2">{t('favourites.title')}</h1>
              <p className="text-slate-600">
                {t('favourites.subtitle')}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Property Type" />
                </SelectTrigger>
                <SelectContent>
                  {propertyTypes.map(type => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  <SelectValue placeholder={t('favourites.sortBy')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">{t('favourites.recent')}</SelectItem>
                  <SelectItem value="price-low">{t('favourites.priceLow')}</SelectItem>
                  <SelectItem value="price-high">{t('favourites.priceHigh')}</SelectItem>
                  <SelectItem value="rating">{t('favourites.rating')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </motion.div>

        {/* Favourites Grid */}
        {filteredFavorites.length > 0 ? (
          <AnimatePresence mode="popLayout">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredFavorites.map((property, index) => (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card 
                    className="group hover:shadow-lg transition-shadow cursor-pointer"
                    onClick={() => onViewProperty?.(property.id)}
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={property.image}
                        alt={property.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      
                      {/* Badges */}
                      <div className="absolute top-4 left-4 flex flex-col gap-2">
                        {!property.available && (
                          <Badge variant="secondary" className="bg-red-500 text-white">
                            {t('favourites.notAvailable')}
                          </Badge>
                        )}
                        <Badge variant="secondary" className="bg-white/90">
                          {property.type.charAt(0).toUpperCase() + property.type.slice(1)}
                        </Badge>
                      </div>

                      {/* Action Buttons */}
                      <div className="absolute top-4 right-4 flex flex-col gap-2">
                        <Button
                          size="icon"
                          variant="secondary"
                          className="bg-white/90 hover:bg-white"
                          onClick={() => removeFavorite(property.id)}
                        >
                          <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                        </Button>
                        <Button
                          size="icon"
                          variant="secondary"
                          className="bg-white/90 hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <CardContent className="p-5 flex-1 flex flex-col">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-slate-900 line-clamp-1 flex-1">{property.title}</h3>
                      </div>

                      <div className="flex items-center gap-1 text-slate-600 text-sm mb-3">
                        <MapPin className="h-4 w-4 flex-shrink-0" />
                        <span className="line-clamp-1">{property.location}</span>
                      </div>

                      <div className="flex items-center gap-4 text-sm text-slate-600 mb-3">
                        <span className="flex items-center gap-1">
                          <Bed className="h-4 w-4" />
                          {property.bedrooms}
                        </span>
                        <span className="flex items-center gap-1">
                          <Bath className="h-4 w-4" />
                          {property.bathrooms}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {property.guests}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 mb-4">
                        <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                        <span className="text-slate-900">{property.rating}</span>
                        <span className="text-slate-600 text-sm">({property.reviews})</span>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-4">
                        {property.amenities.slice(0, 3).map((amenity, i) => (
                          <Badge key={i} variant="secondary" className="text-xs">
                            {amenity}
                          </Badge>
                        ))}
                        {property.amenities.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{property.amenities.length - 3}
                          </Badge>
                        )}
                      </div>

                      <div className="mt-auto pt-4 border-t">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <span className="text-slate-900">${property.price}</span>
                            <span className="text-slate-600 text-sm"> {t('favourites.perNight')}</span>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-500"
                            disabled={!property.available}
                            onClick={(e) => {
                              e.stopPropagation();
                              onBookNow?.(property.id.toString());
                            }}
                          >
                            {property.available ? (
                              <>
                                <Calendar className="h-4 w-4 mr-1" />
                                {t('favourites.bookNow')}
                              </>
                            ) : (
                              t('favourites.notAvailable')
                            )}
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeFavorite(property.id);
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </AnimatePresence>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="text-slate-400 mb-4">
              <Heart className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-slate-900 mb-2">
              {favorites.length === 0 ? "No favourites yet" : "No properties found"}
            </h3>
            <p className="text-slate-600 mb-6">
              {favorites.length === 0 
                ? "Start exploring and save your favorite properties" 
                : "Try adjusting your filters to see more properties"}
            </p>
            {favorites.length === 0 ? (
              onBack && (
                <Button onClick={onBack} className="bg-gradient-to-r from-blue-600 to-cyan-500">
                  Explore Properties
                </Button>
              )
            ) : (
              <Button onClick={() => setFilterType("all")} variant="outline">
                Clear Filters
              </Button>
            )}
          </motion.div>
        )}

        {/* Info Alert */}
        {filteredFavorites.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8"
          >
            <Alert>
              <HomeIcon className="h-4 w-4" />
              <AlertDescription>
                Price and availability may change. Book soon to secure your favorite properties.
              </AlertDescription>
            </Alert>
          </motion.div>
        )}
      </div>
    </div>
  );
}