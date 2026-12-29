import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { listResumes } from "@/lib/db/resumes";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { ResumeTitle } from "@/components/resume-title";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data!.claims.sub as string;

  const resumes = await listResumes(supabase, userId);

  return (
    <div className="mx-auto flex max-w-[1100px] flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-[1.5rem] text-ink">Your resumes</h2>
          <p className="text-[13.5px] text-ink-muted">
            Build a resume, check its ATS score and download the PDF.
          </p>
        </div>
        <Link href="/builder/new" className={buttonVariants()}>
          New resume
        </Link>
      </div>

      {resumes.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-[13.5px] text-ink-muted">
            No resumes yet. Start one from the sample.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {resumes.map((resume) => (
            <Card
              key={resume.id}
              className="relative h-full transition-colors hover:bg-paper"
            >
              <CardHeader className="flex-col gap-2">
                <ResumeTitle
                  resumeId={resume.id}
                  title={resume.title}
                  href={`/builder/${resume.id}`}
                  titleClassName="text-[15px] font-semibold text-ink"
                />
                <CardDescription>
                  Updated {new Date(resume.updated_at).toLocaleDateString()}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
