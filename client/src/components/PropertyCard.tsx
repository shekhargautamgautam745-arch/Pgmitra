import { MapPin, Users, IndianRupee, Wifi, Coffee, Wind } from "lucide-react";
import { Link } from "wouter";
import type { Property } from "@shared/routes";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  // Helper to render icons based on amenities
  const renderAmenityIcon = (amenity: string) => {
    const a = amenity.toLowerCase();
    if (a.includes("wifi") || a.includes("internet")) return <Wifi className="w-3 h-3" />;
    if (a.includes("food") || a.includes("meal")) return <Coffee className="w-3 h-3" />;
    if (a.includes("ac") || a.includes("air")) return <Wind className="w-3 h-3" />;
    return null;
  };

  return (
    <Link href={`/properties/${property.id}`} className="block group">
      <div className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border hover-elevate h-full flex flex-col">
        {/* Image Section */}
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          {property.imageUrl ? (
            <img 
              src={property.imageUrl} 
              alt={property.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground bg-slate-100 dark:bg-slate-800">
              No Image
            </div>
          )}
          
          {/* Badges */}
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/90 text-secondary backdrop-blur-sm shadow-sm">
              {property.type}
            </span>
            {property.availableBeds > 0 ? (
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-500/90 text-white backdrop-blur-sm shadow-sm">
                Available
              </span>
            ) : (
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-500/90 text-white backdrop-blur-sm shadow-sm">
                Full
              </span>
            )}
          </div>
        </div>

        {/* Content Section */}
        <div className="p-5 flex flex-col flex-1">
          <div className="flex justify-between items-start mb-2 gap-4">
            <h3 className="font-display font-bold text-lg text-foreground line-clamp-1 group-hover:text-primary transition-colors">
              {property.title}
            </h3>
            <div className="flex items-center text-primary font-bold whitespace-nowrap">
              <IndianRupee className="w-4 h-4 mr-0.5" />
              {property.price.toLocaleString('en-IN')}<span className="text-xs text-muted-foreground font-normal">/mo</span>
            </div>
          </div>

          <div className="flex items-center text-muted-foreground text-sm mb-4">
            <MapPin className="w-4 h-4 mr-1 shrink-0" />
            <span className="line-clamp-1">{property.location}</span>
          </div>

          {/* Amenities & Meta */}
          <div className="mt-auto pt-4 border-t border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              {property.amenities?.slice(0, 3).map((amenity, i) => (
                <div 
                  key={i} 
                  className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-accent-foreground"
                  title={amenity}
                >
                  {renderAmenityIcon(amenity) || <span className="text-[10px] font-bold">{amenity[0]}</span>}
                </div>
              ))}
              {(property.amenities?.length || 0) > 3 && (
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-medium text-muted-foreground">
                  +{property.amenities!.length - 3}
                </div>
              )}
            </div>

            <div className="flex items-center text-sm font-medium text-secondary bg-accent px-3 py-1.5 rounded-lg">
              <Users className="w-4 h-4 mr-1.5" />
              {property.availableBeds} beds left
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
