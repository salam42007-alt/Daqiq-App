import { useEffect } from "react";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/store/use-app-store";
import { Home, CheckCircle2, XCircle, RotateCcw, Award } from "lucide-react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { cn } from "@/lib/utils";

export default function QuizResultPage() {
  const [location, setLocation] = useLocation();
  const { quizResult, currentQuiz } = useAppStore();

  useEffect(() => {
    if (!quizResult || !currentQuiz) {
      setLocation("/");
      return;
    }

    if (quizResult.percentage >= 80) {
      const duration = 3 * 1000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#22c55e', '#3b82f6', '#f59e0b']
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#22c55e', '#3b82f6', '#f59e0b']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    }
  }, [quizResult, currentQuiz, setLocation]);

  if (!quizResult || !currentQuiz) return null;

  const getLevelLabel = (level: string) => {
    switch(level) {
      case 'beginner': return 'مبتدئ';
      case 'intermediate': return 'متوسط';
      case 'advanced': return 'متقدم';
      case 'ready': return 'جاهز للامتحان';
      default: return level;
    }
  };

  const isSuccess = quizResult.percentage >= 70;

  return (
    <div className="space-y-8 pb-8">
      {/* Score Header */}
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="flex flex-col items-center justify-center pt-8 pb-4"
      >
        <div className="relative w-40 h-40 flex items-center justify-center mb-6">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="80" cy="80" r="70"
              className="stroke-muted fill-none"
              strokeWidth="12"
            />
            <motion.circle
              initial={{ strokeDasharray: "0, 440" }}
              animate={{ strokeDasharray: `${(quizResult.percentage / 100) * 440}, 440` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              cx="80" cy="80" r="70"
              className={cn(
                "fill-none",
                isSuccess ? "stroke-success" : "stroke-orange-500"
              )}
              strokeWidth="12"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-4xl font-display font-black">{quizResult.percentage}%</span>
            <span className="text-sm font-medium text-muted-foreground mt-1">النتيجة</span>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-secondary text-secondary-foreground px-4 py-2 rounded-full font-bold">
          <Award className="w-5 h-5" />
          مستواك: {getLevelLabel(quizResult.readinessLevel)}
        </div>
      </motion.div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Link href="/" className="flex-1">
          <Button variant="outline" className="w-full h-12 rounded-xl">
            <Home className="mr-2 w-4 h-4" /> الرئيسية
          </Button>
        </Link>
        <Link href="/quiz/play" className="flex-1">
          <Button className="w-full h-12 rounded-xl">
            <RotateCcw className="mr-2 w-4 h-4" /> إعادة الاختبار
          </Button>
        </Link>
      </div>

      {/* Answers Review */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold px-1">مراجعة الإجابات</h3>
        <div className="space-y-4">
          {quizResult.results.map((res, index) => {
            const originalQ = currentQuiz.questions.find(q => q.id === res.questionId);
            if (!originalQ) return null;

            return (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                key={res.questionId}
                className={cn(
                  "bg-card p-5 rounded-2xl border-2",
                  res.isCorrect ? "border-success/30" : "border-destructive/30"
                )}
              >
                <div className="flex items-start gap-3 mb-4">
                  {res.isCorrect ? (
                    <CheckCircle2 className="w-6 h-6 text-success shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-6 h-6 text-destructive shrink-0 mt-0.5" />
                  )}
                  <p className="font-semibold leading-relaxed text-foreground" dir="auto">
                    {originalQ.question}
                  </p>
                </div>

                <div className="space-y-2 text-sm ms-9">
                  <div className="flex flex-col gap-1">
                    <span className="text-muted-foreground text-xs">إجابتك:</span>
                    <span className={cn(
                      "font-medium px-3 py-2 rounded-lg",
                      res.isCorrect ? "bg-success/10 text-success-foreground" : "bg-destructive/10 text-destructive-foreground"
                    )}>
                      {res.userAnswer || "لم يتم الإجابة"}
                    </span>
                  </div>
                  
                  {!res.isCorrect && (
                    <div className="flex flex-col gap-1 mt-2">
                      <span className="text-muted-foreground text-xs">الإجابة الصحيحة:</span>
                      <span className="font-medium px-3 py-2 rounded-lg bg-success/10 text-success-foreground">
                        {res.correctAnswer}
                      </span>
                    </div>
                  )}

                  <div className="mt-4 bg-muted/50 p-3 rounded-xl border border-border/50">
                    <p className="text-xs font-semibold mb-1 text-primary">توضيح:</p>
                    <p className="text-sm text-muted-foreground leading-relaxed" dir="auto">
                      {res.explanation}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
