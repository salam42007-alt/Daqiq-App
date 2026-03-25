import { useGetHistory } from "@workspace/api-client-react";
import { Link } from "wouter";
import { ArrowLeft, Clock, FileText, Target, CalendarDays } from "lucide-react";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { motion } from "framer-motion";

export default function HistoryPage() {
  const { data: historyData, isLoading, isError } = useGetHistory();

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Clock className="w-6 h-6 text-primary" /> السجل
        </h1>
      </header>

      {isLoading && (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-card rounded-2xl animate-pulse" />
          ))}
        </div>
      )}

      {isError && (
        <div className="text-center py-12 bg-destructive/5 rounded-3xl border border-destructive/20">
          <p className="text-destructive font-medium">عذراً، تعذر تحميل السجل.</p>
        </div>
      )}

      {historyData?.items && historyData.items.length === 0 && (
        <div className="text-center py-16 flex flex-col items-center justify-center">
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-4">
            <FileText className="w-10 h-10 text-muted-foreground/50" />
          </div>
          <h2 className="text-xl font-bold mb-2">لا توجد سجلات بعد</h2>
          <p className="text-muted-foreground text-sm max-w-[250px]">
            قم بإنشاء أول ملخص لك للبدء في تتبع تقدمك.
          </p>
        </div>
      )}

      {historyData?.items && historyData.items.length > 0 && (
        <div className="space-y-4">
          {historyData.items.map((item, index) => (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              key={item.id}
              className="bg-card rounded-2xl p-5 shadow-sm border border-border hover:shadow-md transition-shadow relative overflow-hidden group"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-emerald-300 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground bg-muted/50 px-2 py-1 rounded-md">
                  <CalendarDays className="w-3.5 h-3.5" />
                  {format(new Date(item.createdAt), "dd MMMM yyyy", { locale: ar })}
                </div>
                <span className="text-[10px] font-bold px-2 py-1 rounded bg-secondary text-secondary-foreground uppercase">
                  {item.language}
                </span>
              </div>
              
              <p className="font-semibold text-foreground mb-4 line-clamp-2 leading-relaxed" dir="auto">
                {item.previewText}
              </p>
              
              <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Target className="w-4 h-4 text-orange-500" />
                    <span>{item.quizzesTaken} اختبارات</span>
                  </div>
                  {item.bestScore !== undefined && (
                    <div className="flex items-center gap-1.5 text-sm font-bold text-success">
                      <span>أعلى نتيجة: {item.bestScore}%</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
