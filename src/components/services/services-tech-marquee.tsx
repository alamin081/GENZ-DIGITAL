import Image from "next/image";

interface MarqueeLogoItem {
  readonly name: string;
  readonly logo: string;
}

const SERVICES_MARQUEE_LOGOS: readonly MarqueeLogoItem[] = [
  { name: "Next.js", logo: "/images/tech/nextjs.svg" },
  { name: "React", logo: "/images/tech/react.svg" },
  { name: "TypeScript", logo: "/images/tech/typescript.svg" },
  { name: "Node.js", logo: "/images/tech/nodejs.svg" },
  { name: "Python", logo: "/images/tech/python.svg" },
  { name: "Go", logo: "/images/tech/go.svg" },
  { name: "Laravel", logo: "/images/tech/laravel.svg" },
  { name: "Django", logo: "/images/tech/django.svg" },
  { name: "Flutter", logo: "/images/tech/flutter.svg" },
  { name: "PyTorch", logo: "/images/tech/pytorch.svg" },
  { name: "TensorFlow", logo: "/images/tech/tensorflow.svg" },
  { name: "OpenCV", logo: "/images/tech/opencv.svg" },
  { name: "Docker", logo: "/images/tech/docker.svg" },
  { name: "Kubernetes", logo: "/images/tech/kubernetes.svg" },
  { name: "Google Cloud", logo: "/images/tech/googlecloud.svg" },
  { name: "Microsoft Azure", logo: "/images/tech/azure.svg" },
  { name: "PostgreSQL", logo: "/images/tech/postgresql.svg" },
  { name: "Redis", logo: "/images/tech/redis.svg" },
  { name: "Cisco", logo: "/images/tech/cisco.svg" },
  { name: "MikroTik", logo: "/images/tech/mikrotik.svg" },
  { name: "Ubiquiti", logo: "/images/tech/ubiquiti.svg" },
  { name: "VMware", logo: "/images/tech/vmware.svg" },
  { name: "MQTT", logo: "/images/tech/mqtt.svg" },
  { name: "Grafana", logo: "/images/tech/grafana.svg" },
] as const;

function MarqueeLogoGroup({
  ariaHidden = false,
  keyPrefix,
}: {
  readonly ariaHidden?: boolean;
  readonly keyPrefix: string;
}) {
  return (
    <ul
      aria-label={ariaHidden ? undefined : "Technologies and platforms we engineer with"}
      aria-hidden={ariaHidden || undefined}
      className="services-marquee-group"
    >
      {SERVICES_MARQUEE_LOGOS.map((item) => (
        <li key={`${keyPrefix}-${item.name}`} className="services-marquee-item">
          <span className="services-marquee-logo-box">
            <Image
              src={item.logo}
              alt={ariaHidden ? "" : item.name}
              width={32}
              height={32}
              unoptimized
              className="services-marquee-logo-img"
            />
          </span>
          <span className="services-marquee-label">{item.name}</span>
        </li>
      ))}
    </ul>
  );
}

export function ServicesTechMarquee() {
  return (
    <section
      aria-label="Technologies and platforms"
      className="services-marquee-band"
    >
      <div className="services-marquee-viewport">
        <div className="services-marquee-track">
          <MarqueeLogoGroup keyPrefix="a" />
          <MarqueeLogoGroup keyPrefix="b" ariaHidden />
        </div>
      </div>
    </section>
  );
}
