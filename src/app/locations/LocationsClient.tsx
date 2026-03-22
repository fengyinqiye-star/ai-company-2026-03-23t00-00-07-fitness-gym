"use client";

import { locations } from "@/data/locations";
import Tabs from "@/components/ui/Tabs";
import LocationDetail from "@/components/sections/LocationDetail";

const tabItems = locations.map((l) => ({
  id: l.id,
  label: l.name.replace("IRON GATE FITNESS ", ""),
}));

export default function LocationsClient() {
  return (
    <Tabs items={tabItems}>
      {(activeId) => {
        const location = locations.find((l) => l.id === activeId);
        if (!location) return null;
        return <LocationDetail location={location} />;
      }}
    </Tabs>
  );
}
