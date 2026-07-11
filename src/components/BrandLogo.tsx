import Image from "next/image";
import { siteConfig } from "@/lib/site";

type BrandLogoProps = {
  locale?: string;
  variant?: "header" | "footer";
  className?: string;
};

export default function BrandLogo({
  locale = "en",
  variant = "header",
  className = "",
}: BrandLogoProps) {
  const isHeader = variant === "header";
  const regdLabel = locale === "hi" ? "(पंजीकृत)" : "(Regd.)";

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <span
        className={`relative shrink-0 overflow-hidden rounded-xl shadow-md transition group-hover:scale-105 ${
          isHeader ? "h-10 w-10 shadow-orange-200/60" : "h-9 w-9 shadow-green-950/30"
        }`}
      >
        <Image
          src={siteConfig.logo}
          alt={siteConfig.shortName}
          fill
          className="object-cover"
          sizes="40px"
          priority={isHeader}
        />
      </span>
      <div className="leading-tight">
        <p
          className={`font-bold transition group-hover:text-orange-600 ${
            isHeader ? "text-sm text-green-900" : "text-base text-white"
          }`}
        >
          {siteConfig.shortName}
        </p>
        <p
          className={`text-xs ${isHeader ? "text-green-700" : "text-green-200"}`}
        >
          {regdLabel}
        </p>
      </div>
    </div>
  );
}
