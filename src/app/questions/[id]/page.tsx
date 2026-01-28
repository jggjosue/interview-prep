import { questions } from '@/lib/questions';
import { notFound } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Play, Send } from 'lucide-react';
import Link from 'next/link';

export default function QuestionPage({ params }: { params: { id: string } }) {
  const question = questions.find((q) => q.id === params.id);

  if (!question) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <Button variant="ghost" asChild>
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>
        </Button>
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <CardTitle className="font-headline text-2xl">
                {question.title}
              </CardTitle>
              <Badge
                variant={
                  question.difficulty === 'Easy'
                    ? 'default'
                    : question.difficulty === 'Medium'
                    ? 'secondary'
                    : 'destructive'
                }
                className="whitespace-nowrap bg-opacity-20"
              >
                {question.difficulty}
              </Badge>
            </div>
            <CardDescription>{question.category}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-foreground/80">{question.description}</p>
          </CardContent>
        </Card>

        <Card className="lg:sticky lg:top-8">
          <CardHeader>
            <CardTitle className="font-headline text-xl">Solution</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              defaultValue={question.code}
              className="min-h-[300px] font-code text-sm"
              placeholder="Write your code here..."
            />
          </CardContent>
          <CardFooter className="flex justify-end gap-2">
            <Button variant="secondary">
              <Play className="mr-2 h-4 w-4" />
              Run Code
            </Button>
            <Button>
              <Send className="mr-2 h-4 w-4" />
              Submit
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return questions.map((question) => ({
    id: question.id,
  }));
}
