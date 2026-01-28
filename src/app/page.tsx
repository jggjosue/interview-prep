import { questions, QuestionCategory } from '@/lib/questions';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  BrainCircuit,
  CheckCircle,
  Circle,
  Database,
  Network,
  ListTodo,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const categoryIcons: Record<QuestionCategory, React.ReactNode> = {
  'Data Structures': <Database className="h-6 w-6" />,
  Algorithms: <BrainCircuit className="h-6 w-6" />,
  'System Design': <Network className="h-6 w-6" />,
};

const categoryDescriptions: Record<QuestionCategory, string> = {
  'Data Structures': 'Fundamental building blocks for organizing data.',
  Algorithms: 'Step-by-step procedures for calculations and data processing.',
  'System Design': 'The process of defining the architecture for a system.',
};

export default function Home() {
  const categories = Array.from(
    new Set(questions.map((q) => q.category))
  ) as QuestionCategory[];

  const stats = categories.map((category) => {
    const categoryQuestions = questions.filter((q) => q.category === category);
    const total = categoryQuestions.length;
    const completed = categoryQuestions.filter(
      (q) => q.status === 'Completed'
    ).length;
    const progress = total > 0 ? (completed / total) * 100 : 0;
    return {
      category,
      total,
      completed,
      progress,
      questions: categoryQuestions,
    };
  });

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="font-headline text-4xl font-bold tracking-tight lg:text-5xl">
          Welcome to Interview Prep
        </h1>
        <p className="text-lg text-muted-foreground">
          Your journey to landing a dream programming job starts here.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.category} className="flex flex-col">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="font-headline text-2xl flex items-center gap-3">
                  {categoryIcons[stat.category]}
                  {stat.category}
                </CardTitle>
                <span className="text-sm font-semibold text-muted-foreground">
                  {stat.completed}/{stat.total}
                </span>
              </div>
              <CardDescription>{categoryDescriptions[stat.category]}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-grow flex-col justify-between gap-4">
              <div>
                <Progress value={stat.progress} className="h-2" />
                <ul className="mt-4 space-y-2">
                  {stat.questions.slice(0, 3).map((question) => (
                    <li key={question.id}>
                      <Link
                        href={`/questions/${question.id}`}
                        className="flex items-center gap-3 rounded-md p-2 text-sm transition-colors hover:bg-secondary"
                      >
                        {question.status === 'Completed' ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : question.status === 'In Progress' ? (
                          <ListTodo className="h-4 w-4 text-yellow-500" />
                        ) : (
                          <Circle className="h-4 w-4 text-muted-foreground" />
                        )}
                        <span className="flex-1 truncate">{question.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              {stat.questions.length > 3 && (
                <Button variant="outline" size="sm" asChild>
                  <Link href="#">View all {stat.category}</Link>
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
