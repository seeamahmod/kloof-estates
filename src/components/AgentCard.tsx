import { Link } from "react-router-dom";
import { agentBySlug } from "../data/team";
import { Photo } from "./Photo";

/** Small portrait with name and patch, linked to the team page. */
export const AgentCard = ({ slug, tone = "dark" }: { slug: string; tone?: "dark" | "sand" }) => {
  const agent = agentBySlug(slug);
  return (
    <Link to={`/team#${agent.slug}`} className="group flex items-center gap-5">
      <span className="relative block h-24 w-20 shrink-0 overflow-hidden rounded-kloof">
        <Photo name={agent.photo} alt="" sizes="120px" className="object-top transition-transform duration-700 ease-out-soft group-hover:scale-105" />
      </span>
      <span className="flex flex-col gap-2">
        <span className="link-line self-start leading-[1.3] font-semibold">{agent.name}</span>
        <span className={`t-label uppercase leading-[1.4] ${tone === "sand" ? "text-earth" : "text-sage"}`}>
          {agent.area} · {agent.years} years
        </span>
      </span>
    </Link>
  );
};
