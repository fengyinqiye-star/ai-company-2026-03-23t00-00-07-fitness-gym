import { Location } from "@/types";

interface LocationDetailProps {
  location: Location;
}

export default function LocationDetail({ location }: LocationDetailProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Gallery */}
      <div className="space-y-4">
        <div className="aspect-video bg-background-card rounded-lg flex items-center justify-center">
          <span className="text-text-secondary text-sm font-heading">
            {location.name} - Interior
          </span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {location.images.slice(1).map((img, i) => (
            <div
              key={i}
              className="aspect-video bg-background-card rounded-lg flex items-center justify-center"
            >
              <span className="text-text-secondary text-xs">
                Photo {i + 2}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Details */}
      <div className="space-y-6">
        <div>
          <h3 className="font-heading text-2xl font-bold text-text-primary mb-4">
            {location.name}
          </h3>
          <dl className="space-y-3">
            <div className="flex gap-4">
              <dt className="text-text-secondary text-sm w-20 flex-shrink-0">
                住所
              </dt>
              <dd className="text-text-primary text-sm">{location.address}</dd>
            </div>
            <div className="flex gap-4">
              <dt className="text-text-secondary text-sm w-20 flex-shrink-0">
                電話
              </dt>
              <dd className="text-text-primary text-sm">
                <a
                  href={`tel:${location.phone}`}
                  className="hover:text-gold transition-colors"
                >
                  {location.phone}
                </a>
              </dd>
            </div>
            <div className="flex gap-4">
              <dt className="text-text-secondary text-sm w-20 flex-shrink-0">
                営業時間
              </dt>
              <dd className="text-text-primary text-sm">{location.hours}</dd>
            </div>
            <div className="flex gap-4">
              <dt className="text-text-secondary text-sm w-20 flex-shrink-0">
                アクセス
              </dt>
              <dd className="text-text-primary text-sm">
                {location.access}
                <br />
                <span className="text-text-secondary">
                  ({location.nearestStation})
                </span>
              </dd>
            </div>
          </dl>
        </div>

        <div>
          <h4 className="text-gold font-heading font-bold text-sm tracking-wider uppercase mb-3">
            Facilities
          </h4>
          <ul className="grid grid-cols-1 gap-2">
            {location.facilities.map((f, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                <span className="text-gold flex-shrink-0">-</span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Map placeholder */}
        <div className="aspect-video bg-background-card rounded-lg flex items-center justify-center border border-white/5">
          <span className="text-text-secondary text-sm">
            Google Maps - {location.name.replace("IRON GATE FITNESS ", "")}
          </span>
        </div>
      </div>
    </div>
  );
}
