'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  type IndianState,
  getGoogleMapsUrl,
  indianStates,
} from '@/lib/indian-states';

export function IconicStatesSection() {
  const [selected, setSelected] = useState<IndianState | null>(null);

  return (
    <>
      <section id="discover" className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-[1400px]">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
              Explore the <span className="text-primary">Iconic States</span> of India
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From the Himalayas to the golden shores, journey through the diverse heart of the subcontinent.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {indianStates.map((state) => (
              <Card
                key={state.slug}
                className="group glass-card border-none overflow-hidden hover:translate-y-[-8px] transition-all duration-500 shadow-xl bg-white"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={state.image}
                    alt={state.name}
                    data-ai-hint={state.imageHint}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <Badge className="bg-primary/90 text-white border-none px-3 py-1 font-bold">
                      {state.tagline}
                    </Badge>
                  </div>
                </div>
                <div className="p-8 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {state.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSelected(state)}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary opacity-70 transition-all hover:opacity-100 hover:bg-primary/20 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      aria-label={`View ${state.name} on map and tourist places`}
                    >
                      <MapPin className="h-5 w-5" />
                    </button>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{state.description}</p>
                  <Button
                    variant="link"
                    asChild
                    className="p-0 h-auto text-primary font-bold group-hover:gap-2 transition-all"
                  >
                    <Link href="/dashboard">
                      Plan this state <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto rounded-[24px]">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl flex items-center gap-2">
                  <MapPin className="h-6 w-6 text-primary shrink-0" />
                  {selected.name}
                </DialogTitle>
                <DialogDescription className="text-base">
                  Capital: <span className="font-medium text-foreground">{selected.capital}</span>
                  {' · '}
                  {selected.tagline}
                </DialogDescription>
              </DialogHeader>

              <div className="relative aspect-video rounded-2xl overflow-hidden">
                <img
                  src={selected.image}
                  alt={selected.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">{selected.description}</p>

              <div className="space-y-3">
                <h4 className="text-sm font-bold text-primary uppercase tracking-widest">
                  Top tourist places
                </h4>
                <ul className="space-y-2">
                  {selected.touristPlaces.map((place) => (
                    <li key={place.name}>
                      <a
                        href={getGoogleMapsUrl(place.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 rounded-xl border border-gray-100 bg-gray-50/80 px-4 py-3 text-sm transition-colors hover:border-primary/30 hover:bg-primary/5 group"
                      >
                        <span className="font-medium text-foreground group-hover:text-primary">
                          {place.name}
                        </span>
                        <span className="flex items-center gap-2 shrink-0">
                          <Badge variant="outline" className="text-[10px]">
                            {place.type}
                          </Badge>
                          <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button className="flex-1 bg-primary text-white neon-glow" asChild>
                  <a
                    href={getGoogleMapsUrl(selected.mapQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Navigation className="mr-2 h-4 w-4" />
                    Open in Google Maps
                  </a>
                </Button>
                <Button variant="outline" className="flex-1" asChild>
                  <Link href={`/map?state=${selected.slug}`} onClick={() => setSelected(null)}>
                    View on Map Hub
                  </Link>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
