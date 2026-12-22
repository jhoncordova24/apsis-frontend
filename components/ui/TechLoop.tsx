"use client";
import { FaAws } from "react-icons/fa6";
import { RiOpenaiFill } from "react-icons/ri";
import {
  SiDocker, SiGraphql, SiNextdotjs, SiNodedotjs, SiPostgresql, SiPrisma, SiPython,
  SiReact, SiRedis, SiTailwindcss, SiTerraform, SiTypescript, SiVercel,
} from "react-icons/si";
import LogoLoop, { type LogoItem } from "./LogoLoop";
import { copy } from "@/lib/content/copy";

// [icono, sitio oficial, color de marca al pasar el cursor]
const brands: Record<string, [React.ReactNode, string, string?]> = {
  TypeScript: [<SiTypescript />, "https://www.typescriptlang.org", "#3178c6"],
  "Next.js": [<SiNextdotjs />, "https://nextjs.org", "#ffffff"],
  React: [<SiReact />, "https://react.dev", "#61dafb"],
  "Node.js": [<SiNodedotjs />, "https://nodejs.org", "#5fa04e"],
  PostgreSQL: [<SiPostgresql />, "https://www.postgresql.org", "#699eca"],
  Prisma: [<SiPrisma />, "https://www.prisma.io", "#ffffff"],
  Tailwind: [<SiTailwindcss />, "https://tailwindcss.com", "#38bdf8"],
  "React Native": [<SiReact />, "https://reactnative.dev", "#61dafb"],
  Python: [<SiPython />, "https://www.python.org", "#ffd43b"],
  Docker: [<SiDocker />, "https://www.docker.com", "#2496ed"],
  AWS: [<FaAws />, "https://aws.amazon.com", "#ff9900"],
  Vercel: [<SiVercel />, "https://vercel.com", "#ffffff"],
  Redis: [<SiRedis />, "https://redis.io", "#ff4438"],
  GraphQL: [<SiGraphql />, "https://graphql.org", "#e10098"],
  OpenAI: [<RiOpenaiFill />, "https://openai.com", "#ffffff"],
  Terraform: [<SiTerraform />, "https://www.terraform.io", "#844fba"],
};

const logos: LogoItem[] = copy.stack.map((title) => {
  const [node, href, hoverColor] = brands[title] ?? [null, undefined];
  return { node, title, href, hoverColor };
});
const half = Math.ceil(logos.length / 2);
const rows = [logos.slice(0, half), logos.slice(half)];

export default function TechLoop() {
  return (
    <div className="space-y-2 text-white/40">
      {rows.map((row, i) => (
        <LogoLoop
          key={i}
          logos={row}
          direction={i === 0 ? "left" : "right"}
          speed={50}
          logoHeight={34}
          gap={64}
          labels="inline"
          scaleOnHover
          intro={false}
          ariaLabel={`Tecnologías que usamos (${i + 1})`}
        />
      ))}
    </div>
  );
}
