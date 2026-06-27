import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  className?: string;
  background?: "default" | "secondary" | "beige" | "charcoal";
  children: React.ReactNode;
  as?: "section" | "article" | "aside";
}

const backgrounds: Record<NonNullable<SectionProps["background"]>, string> = {
  default: "bg-bg",
  secondary: "bg-bg-secondary",
  beige: "bg-beige",
  charcoal: "bg-charcoal text-white",
};

export default function Section({
  id,
  className,
  background = "default",
  children,
  as = "section",
}: SectionProps) {
  const Tag = as;
  return (
    <Tag
      id={id}
      className={cn(
        "py-30 md:py-40",
        backgrounds[background],
        className
      )}
    >
      {children}
    </Tag>
  );
}
