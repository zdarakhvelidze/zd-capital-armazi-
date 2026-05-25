import { ResearchForm } from "@/components/ResearchForm";

export default function NewResearchPage() {
  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold">New research report</h1>
      <p className="mt-1 text-sm text-muted">
        Write your analysis in Markdown. News for this ticker will attach
        automatically when you sync.
      </p>
      <div className="mt-8">
        <ResearchForm />
      </div>
    </div>
  );
}
