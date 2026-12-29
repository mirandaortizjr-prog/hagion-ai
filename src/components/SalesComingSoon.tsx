import { Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";

// Shown in place of purchase controls while sales are paused (see src/lib/salesPause.ts).
export function SalesComingSoon({ bare = false }: { bare?: boolean }) {
  const { t } = useLanguage();
  const body = (
    <div className="flex flex-col items-center gap-2 py-6 text-center">
      <Clock className="h-6 w-6 text-primary" />
      <p className="text-lg font-semibold">{t("sales_coming_soon")}</p>
      <p className="text-sm text-muted-foreground">{t("sales_coming_soon_desc")}</p>
    </div>
  );
  if (bare) return body;
  return (
    <Card>
      <CardContent className="pt-6">{body}</CardContent>
    </Card>
  );
}
