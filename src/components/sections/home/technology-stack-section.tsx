import { Container } from "@/components/ui";
import { TechStackTabs, type TechSectorTab } from "./tech-stack-tabs";

const TECH_SECTOR_TABS: readonly TechSectorTab[] = [
  {
    id: "frameworks",
    label: "Frameworks & Web",
    items: [
      { name: "Next.js", logo: "/images/tech/nextjs.svg" },
      { name: "React", logo: "/images/tech/react.svg" },
      { name: "TypeScript", logo: "/images/tech/typescript.svg" },
      { name: "Node.js", logo: "/images/tech/nodejs.svg" },
      { name: "Laravel", logo: "/images/tech/laravel.svg" },
      { name: "Django", logo: "/images/tech/django.svg" },
      { name: "FastAPI", logo: "/images/tech/fastapi.svg" },
      { name: "Go", logo: "/images/tech/go.svg" },
      { name: "PostgreSQL", logo: "/images/tech/postgresql.svg" },
      { name: "Redis", logo: "/images/tech/redis.svg" },
      { name: "GraphQL", logo: "/images/tech/graphql.svg" },
      { name: "Tailwind CSS", logo: "/images/tech/tailwindcss.svg" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile App",
    items: [
      { name: "React Native", logo: "/images/tech/react.svg" },
      { name: "Flutter", logo: "/images/tech/flutter.svg" },
      { name: "Swift", logo: "/images/tech/swift.svg" },
      { name: "Kotlin", logo: "/images/tech/kotlin.svg" },
      { name: "Android", logo: "/images/tech/android.svg" },
      { name: "Firebase", logo: "/images/tech/firebase.svg" },
    ],
  },
  {
    id: "ai",
    label: "Artificial Intelligence",
    items: [
      { name: "Python", logo: "/images/tech/python.svg" },
      { name: "PyTorch", logo: "/images/tech/pytorch.svg" },
      { name: "TensorFlow", logo: "/images/tech/tensorflow.svg" },
      { name: "OpenCV", logo: "/images/tech/opencv.svg" },
      { name: "ONNX Runtime", logo: "/images/tech/onnx.svg" },
      { name: "LangChain", logo: "/images/tech/langchain.svg" },
      { name: "Hugging Face", logo: "/images/tech/huggingface.svg" },
      { name: "scikit-learn", logo: "/images/tech/scikit-learn.svg" },
    ],
  },
  {
    id: "devops",
    label: "Cloud & DevOps",
    items: [
      { name: "Docker", logo: "/images/tech/docker.svg" },
      { name: "Kubernetes", logo: "/images/tech/kubernetes.svg" },
      { name: "Google Cloud", logo: "/images/tech/googlecloud.svg" },
      { name: "Microsoft Azure", logo: "/images/tech/azure.svg" },
      { name: "Linux", logo: "/images/tech/linux.svg" },
      { name: "Nginx", logo: "/images/tech/nginx.svg" },
      { name: "Terraform", logo: "/images/tech/terraform.svg" },
      { name: "GitHub Actions", logo: "/images/tech/githubactions.svg" },
    ],
  },
  {
    id: "infrastructure-iot",
    label: "Infrastructure & IoT",
    items: [
      { name: "Cisco", logo: "/images/tech/cisco.svg" },
      { name: "MikroTik", logo: "/images/tech/mikrotik.svg" },
      { name: "Ubiquiti", logo: "/images/tech/ubiquiti.svg" },
      { name: "VMware", logo: "/images/tech/vmware.svg" },
      { name: "MQTT", logo: "/images/tech/mqtt.svg" },
      { name: "Raspberry Pi", logo: "/images/tech/raspberrypi.svg" },
      { name: "Arduino", logo: "/images/tech/arduino.svg" },
      { name: "Grafana", logo: "/images/tech/grafana.svg" },
    ],
  },
] as const;

export function TechnologyStackSection() {
  return (
    <section
      aria-labelledby="technology-expertise-heading"
      className="border-b border-border bg-[#F8F8FC] py-20 sm:py-24"
    >
      <Container>
        <div
          data-gsap="section-heading"
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-14"
        >
          <h2
            id="technology-expertise-heading"
            className="text-section-display text-balance text-foreground"
          >
            Proven Platforms Across{" "}
            <span className="text-brand">Every Engineering Sector</span>
          </h2>
          <p className="text-capability-desc mx-auto mt-4 max-w-2xl text-muted-foreground">
            Explore the mature frameworks, AI libraries, cloud platforms, and
            infrastructure ecosystems our engineers build on.
          </p>
        </div>

        <div data-gsap="tech-card">
          <TechStackTabs tabs={TECH_SECTOR_TABS} />
        </div>
      </Container>
    </section>
  );
}
