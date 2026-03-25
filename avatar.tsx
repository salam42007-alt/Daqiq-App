import { Link, useRoute } from "wouter";
import { Home, FileText, CheckSquare, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export function BottomNav() {
  const [isHome] = useRoute("/");
  const [isSummarize] = useRoute("/summarize");
  const [isSummaryResult] = useRoute("/summary/result");
  const [isQuizPlay] = useRoute("/quiz/play");
  const [isQuizResult] = useRoute("/quiz/result");
  const [isHistory] = useRoute("/history");

  const navItems = [
    {
      label: "الرئيسية",
      href: "/",
      icon: Home,
      isActive: isHome,
    },
    {
      label: "تلخيص",
      href: "/summarize",
      icon: FileText,
      isActive: isSummarize || isSummaryResult,
    },
    {
      label: "اختبار",
      href: "/quiz/play", // Fallback, usually accessed via flow
      icon: CheckSquare,
      isActive: isQuizPlay || isQuizResult,
    },
    {
      label: "السجل",
      href: "/history",
      icon: Clock,
      isActive: isHistory,
    },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-t border-border pb-safe">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto px-4">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors duration-200",
              item.isActive
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <div className="relative">
              <item.icon
                className={cn(
                  "w-6 h-6 transition-transform duration-300",
                  item.isActive && "scale-110"
                )}
                strokeWidth={item.isActive ? 2.5 : 2}
              />
              {item.isActive && (
                <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
              )}
            </div>
            <span className="text-[10px] font-medium mt-1">{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
