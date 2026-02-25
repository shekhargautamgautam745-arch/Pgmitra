import { Layout } from "@/components/Layout";
import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { useProperties, useCreateProperty, useDeleteProperty } from "@/hooks/use-properties";
import { PropertyCard } from "@/components/PropertyCard";
import { Plus, Home, Settings, Trash2, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const { user, isLoading: authLoading } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  // Only owners see their own properties. In a real app, API would filter by ownerId.
  // For demo, we'll fetch all and filter client side if needed, or assume backend filters.
  const { data: properties, isLoading: propsLoading } = useProperties();
  const deleteMutation = useDeleteProperty();
  
  // New property state
  const [isAdding, setIsAdding] = useState(false);
  const createMutation = useCreateProperty();
  
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    price: "",
    type: "Co-ed",
    availableBeds: "1",
    amenities: "WiFi, AC",
    imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800"
  });

  useEffect(() => {
    if (!authLoading && !user) {
      setLocation("/auth");
    }
  }, [user, authLoading, setLocation]);

  if (authLoading || !user) return <Layout><div className="flex p-20 justify-center"><Loader2 className="animate-spin text-primary" /></div></Layout>;

  const ownerProps = properties?.filter(p => p.ownerId === user.id) || [];

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate({
      ...formData,
      ownerId: user.id,
      price: parseInt(formData.price),
      availableBeds: parseInt(formData.availableBeds),
      amenities: formData.amenities.split(',').map(s => s.trim())
    }, {
      onSuccess: () => {
        setIsAdding(false);
        toast({ title: "Property Listed!" });
      }
    });
  };

  return (
    <Layout>
      <div className="bg-slate-50 dark:bg-slate-900 min-h-screen py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-10">
            <h1 className="text-3xl font-display font-bold text-secondary">Hello, {user.name}</h1>
            <p className="text-muted-foreground capitalize">Role: {user.role}</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {/* Sidebar menu */}
            <div className="col-span-1 space-y-2">
              <button className="w-full flex items-center gap-3 p-4 rounded-xl bg-primary text-white font-bold shadow-md">
                <Home className="w-5 h-5" /> My Listings
              </button>
              <button className="w-full flex items-center gap-3 p-4 rounded-xl text-secondary hover:bg-slate-200 dark:hover:bg-slate-800 font-medium transition-colors">
                <Settings className="w-5 h-5" /> Account Settings
              </button>
            </div>

            {/* Main Area */}
            <div className="col-span-1 md:col-span-3">
              {user.role === 'owner' ? (
                <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 shadow-sm border border-border">
                  <div className="flex justify-between items-center mb-8">
                    <h2 className="text-xl font-bold text-secondary">Your Properties</h2>
                    <button 
                      onClick={() => setIsAdding(!isAdding)}
                      className="px-4 py-2 rounded-lg bg-secondary text-white font-semibold flex items-center gap-2 text-sm hover:bg-secondary/90 transition-colors"
                    >
                      {isAdding ? "Cancel" : <><Plus className="w-4 h-4"/> Add New</>}
                    </button>
                  </div>

                  {isAdding && (
                    <form onSubmit={handleCreate} className="bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl border border-border mb-8 space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-bold text-secondary uppercase tracking-wider mb-1 block">Title</label>
                          <input required value={formData.title} onChange={e=>setFormData({...formData, title: e.target.value})} className="w-full p-3 rounded-xl border border-border" />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-secondary uppercase tracking-wider mb-1 block">Location</label>
                          <input required value={formData.location} onChange={e=>setFormData({...formData, location: e.target.value})} className="w-full p-3 rounded-xl border border-border" />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-secondary uppercase tracking-wider mb-1 block">Price / Month</label>
                          <input required type="number" value={formData.price} onChange={e=>setFormData({...formData, price: e.target.value})} className="w-full p-3 rounded-xl border border-border" />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-secondary uppercase tracking-wider mb-1 block">Type</label>
                          <select value={formData.type} onChange={e=>setFormData({...formData, type: e.target.value})} className="w-full p-3 rounded-xl border border-border">
                            <option>Boys</option><option>Girls</option><option>Co-ed</option>
                          </select>
                        </div>
                        <div className="md:col-span-2">
                          <label className="text-xs font-bold text-secondary uppercase tracking-wider mb-1 block">Amenities (comma separated)</label>
                          <input value={formData.amenities} onChange={e=>setFormData({...formData, amenities: e.target.value})} className="w-full p-3 rounded-xl border border-border" placeholder="WiFi, AC, Food" />
                        </div>
                        <div className="md:col-span-2">
                          <label className="text-xs font-bold text-secondary uppercase tracking-wider mb-1 block">Description</label>
                          <textarea required value={formData.description} onChange={e=>setFormData({...formData, description: e.target.value})} className="w-full p-3 rounded-xl border border-border" rows={3}></textarea>
                        </div>
                      </div>
                      <button disabled={createMutation.isPending} className="px-6 py-3 bg-primary text-white rounded-xl font-bold flex items-center gap-2">
                        {createMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin"/> : "Publish Listing"}
                      </button>
                    </form>
                  )}

                  {propsLoading ? (
                    <Loader2 className="w-8 h-8 animate-spin mx-auto text-primary" />
                  ) : ownerProps.length > 0 ? (
                    <div className="grid sm:grid-cols-2 gap-6">
                      {ownerProps.map(p => (
                        <div key={p.id} className="relative group">
                          <PropertyCard property={p} />
                          <button 
                            onClick={(e) => {
                              e.preventDefault();
                              if(confirm('Are you sure?')) deleteMutation.mutate(p.id);
                            }}
                            className="absolute top-4 right-4 p-2 bg-red-500 text-white rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 text-muted-foreground border-2 border-dashed border-border rounded-2xl">
                      You haven't listed any properties yet.
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-sm border border-border text-center py-20">
                  <h3 className="text-2xl font-bold text-secondary mb-2">No Saved Properties</h3>
                  <p className="text-muted-foreground mb-6">Start exploring to find your next home.</p>
                  <button onClick={() => setLocation('/properties')} className="px-6 py-3 rounded-xl bg-primary text-white font-bold shadow-lg">Explore PGs</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
