import { Layout } from "@/components/Layout";
import { useProperty } from "@/hooks/use-properties";
import { useParams } from "wouter";
import { MapPin, IndianRupee, Users, CheckCircle2, Phone, Mail, Loader2, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function PropertyDetails() {
  const params = useParams();
  const id = Number(params.id);
  const { data: property, isLoading, error } = useProperty(id);

  if (isLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="w-12 h-12 text-primary animate-spin" />
        </div>
      </Layout>
    );
  }

  if (error || !property) {
    return (
      <Layout>
        <div className="max-w-3xl mx-auto py-20 px-4 text-center">
          <h2 className="text-2xl font-bold text-secondary mb-4">Property not found</h2>
          <Link href="/properties" className="text-primary hover:underline flex items-center justify-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Back to listings
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-slate-50 dark:bg-slate-900 min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <Link href="/properties" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Search
          </Link>

          {/* Image Gallery (Simplified to Hero Image for now) */}
          <div className="w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden mb-10 relative shadow-xl">
            {property.imageUrl ? (
              <img 
                src={property.imageUrl} 
                alt={property.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-muted-foreground text-xl">
                No Image Available
              </div>
            )}
            <div className="absolute top-6 left-6 flex gap-3">
              <span className="px-4 py-2 rounded-full font-bold bg-white text-secondary shadow-lg">
                {property.type}
              </span>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h1 className="text-3xl md:text-5xl font-display font-bold text-secondary mb-4">{property.title}</h1>
                <div className="flex items-center text-lg text-muted-foreground">
                  <MapPin className="w-5 h-5 mr-2 text-primary" />
                  {property.location}
                </div>
              </div>

              <div className="prose prose-lg dark:prose-invert">
                <h3 className="text-2xl font-bold text-secondary mb-4">About this place</h3>
                <p className="text-muted-foreground leading-relaxed">{property.description}</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-secondary mb-6">Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {property.amenities?.map((amenity, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-white dark:bg-slate-800 border border-border">
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                      <span className="font-medium text-secondary">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Pricing & Contact */}
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-border shadow-xl sticky top-28">
                <div className="flex items-end gap-1 mb-6">
                  <IndianRupee className="w-8 h-8 text-primary" />
                  <span className="text-4xl font-display font-extrabold text-secondary leading-none">{property.price.toLocaleString('en-IN')}</span>
                  <span className="text-muted-foreground mb-1">/ month</span>
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl mb-8">
                  <div className="flex items-center gap-3 text-secondary font-medium">
                    <Users className="w-5 h-5 text-primary" />
                    Available Beds
                  </div>
                  <span className="text-xl font-bold text-secondary">{property.availableBeds}</span>
                </div>

                <div className="space-y-4">
                  <button className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                    <Phone className="w-5 h-5" />
                    Contact Owner
                  </button>
                  <button className="w-full py-4 rounded-xl bg-slate-100 dark:bg-slate-700 text-secondary dark:text-white font-bold hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors flex items-center justify-center gap-2">
                    <Mail className="w-5 h-5" />
                    Send Message
                  </button>
                </div>
                
                <p className="text-center text-xs text-muted-foreground mt-6">
                  Usually responds within 24 hours. No brokerage fees.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}
