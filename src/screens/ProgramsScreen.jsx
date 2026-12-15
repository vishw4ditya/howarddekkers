import { ROUTES } from '../config';
import { siteData } from '../data/siteData';
import { ProgramCard } from '../components/ui/ProgramCard';
import { SectionHeader } from '../components/ui/SectionHeader';

// Programs area: separates the currently offered program from the 7 proposed Coming Soon educational ideas.
export function ProgramsScreen({ onNavigate, onAskAboutProgram }) {
  const { activeProgram, proposedPrograms } = siteData.programsArea;

  return (
    <div className="animate-screen-in px-4 pt-4 space-y-5 max-w-4xl mx-auto">
      <section aria-labelledby="active-program-heading" className="space-y-3">
        <SectionHeader
          id="active-program-heading"
          title="Current Program"
          subtitle="Available through Howard Dekkers"
        />

        <ProgramCard
          program={activeProgram}
          isAvailable
          actionLabel="View program"
          onAction={() => onNavigate(ROUTES.PROGRAM)}
        />
      </section>

      <section aria-labelledby="proposed-programs-heading" className="space-y-3">
        <SectionHeader
          id="proposed-programs-heading"
          title="Proposed Program Ideas"
          subtitle="Coming soon · Educational topics"
        />

        <div className="grid grid-cols-1 tablet:grid-cols-2 gap-3.5">
          {proposedPrograms.map((program) => (
            <ProgramCard
              key={program.id}
              program={program}
              actionLabel="Ask about this program"
              onAction={onAskAboutProgram}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
