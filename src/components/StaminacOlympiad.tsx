import { useState, type FormEvent } from 'react';
import { Award, BookOpen, CalendarDays, ExternalLink, GraduationCap, Send, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import bookCover from '@/assets/olympiad/book-cover.jpg.asset.json';
import intermediateRoundOne from '@/assets/olympiad/intermediate-round-1.pdf.asset.json';
import advancedRoundOne from '@/assets/olympiad/advanced-round-1.pdf.asset.json';
import intermediateRoundTwo from '@/assets/olympiad/intermediate-round-2.pdf.asset.json';
import advancedRoundTwo from '@/assets/olympiad/advanced-round-2.pdf.asset.json';
import participationCertificate from '@/assets/olympiad/participation-certificate.pdf.asset.json';
import completeBook from '@/assets/olympiad/complete-book.pdf.asset.json';

const resources = [
  { title: 'Intermediate · Round 1', description: 'Question paper', href: intermediateRoundOne.url },
  { title: 'Advanced · Round 1', description: 'Question paper', href: advancedRoundOne.url },
  { title: 'Intermediate · Round 2', description: 'Question paper', href: intermediateRoundTwo.url },
  { title: 'Advanced · Round 2', description: 'Question paper', href: advancedRoundTwo.url },
  { title: 'Participation certificate', description: 'Certificate PDF', href: participationCertificate.url },
  { title: 'Complete preparation book', description: 'All levels · PDF', href: completeBook.url },
];

type Registration = {
  studentName: string;
  grade: string;
  school: string;
  level: string;
  guardianPhone: string;
};

const StaminacOlympiad = () => {
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const [shareMessage, setShareMessage] = useState('');

  const shareRegistration = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const registration: Registration = {
      studentName: String(formData.get('studentName') ?? '').trim(),
      grade: String(formData.get('grade') ?? '').trim(),
      school: String(formData.get('school') ?? '').trim(),
      level: String(formData.get('level') ?? '').trim(),
      guardianPhone: String(formData.get('guardianPhone') ?? '').trim(),
    };

    const details = [
      'Staminac Space Science Olympiad registration',
      `Student: ${registration.studentName}`,
      `Class/grade: ${registration.grade}`,
      registration.school ? `School: ${registration.school}` : '',
      `Level: ${registration.level}`,
      `Parent/guardian contact: ${registration.guardianPhone}`,
    ].filter(Boolean).join('\n');

    if (navigator.share) {
      try {
        await navigator.share({ title: 'Staminac Olympiad registration', text: details });
        setShareMessage('Share sheet closed. Make sure you send these details to the Staminac organizer to complete registration.');
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return;
        setShareMessage('Could not open sharing. Please try again or copy the details manually.');
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(details);
      setShareMessage('Registration details copied. Paste them to the Staminac organizer to complete registration.');
    } catch {
      setShareMessage('Sharing is unavailable in this browser. Please try again from a secure browser tab.');
    }
  };

  return (
    <section id="staminac-olympiad" className="px-4 py-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="glass-card overflow-hidden rounded-md border border-primary/30">
          <div className="grid items-center gap-8 p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_220px] md:p-10">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                <Trophy className="h-4 w-4" />
                STAMINAC SPACE SCIENCE OLYMPIAD
              </div>
              <h2 className="mb-4 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
                Your next space science challenge starts here.
              </h2>
              <p className="mb-6 max-w-2xl text-muted-foreground">
                Take part every Tuesday. Choose Intermediate or Advanced, then aim for a place in Round 2.
              </p>
              <div className="mb-7 grid gap-4 border-y border-border py-5 sm:grid-cols-3">
                <div className="flex items-start gap-3">
                  <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div><p className="font-semibold">Every Tuesday</p><p className="text-sm text-muted-foreground">Weekly Olympiad</p></div>
                </div>
                <div className="flex items-start gap-3">
                  <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <div><p className="font-semibold">Two levels</p><p className="text-sm text-muted-foreground">Intermediate · Advanced</p></div>
                </div>
                <div className="flex items-start gap-3">
                  <Award className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                  <div><p className="font-semibold">Two rounds</p><p className="text-sm text-muted-foreground">Top Round 1 scores advance</p></div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button onClick={() => { setShareMessage(''); setRegistrationOpen(true); }}>
                  <Trophy className="h-4 w-4" /> Register for the Olympiad
                </Button>
                <Button variant="outline" asChild>
                  <a href="#staminac-resources"><BookOpen className="h-4 w-4" /> Question papers & book</a>
                </Button>
              </div>
            </div>
            <div className="mx-auto w-full max-w-[190px] md:max-w-[220px]">
              <img
                src={bookCover.url}
                alt="Staminac Space Science Olympiad preparation book cover"
                className="aspect-[3/4] w-full rounded-sm border border-border object-cover shadow-card"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div id="staminac-resources" className="scroll-mt-24 pt-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="mb-1 text-sm font-semibold text-accent">STUDY & PARTICIPATE</p>
              <h3 className="text-2xl font-bold sm:text-3xl">Olympiad papers and book</h3>
            </div>
            <p className="max-w-lg text-sm text-muted-foreground">Round 1, Round 2, both levels, and a participation certificate.</p>
          </div>
          <div className="grid gap-x-8 md:grid-cols-2">
            {resources.map((resource) => (
              <div key={resource.title} className="flex min-w-0 items-center justify-between gap-3 border-b border-border py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <BookOpen className="h-5 w-5 shrink-0 text-primary" />
                  <div className="min-w-0">
                    <p className="truncate font-medium">{resource.title}</p>
                    <p className="text-sm text-muted-foreground">{resource.description}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <a href={resource.href} target="_blank" rel="noreferrer" aria-label={`Open ${resource.title}`}>
                    Open <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Dialog open={registrationOpen} onOpenChange={setRegistrationOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Staminac Olympiad registration</DialogTitle>
            <DialogDescription>
              Enter participant details, then choose the Staminac organizer in your share menu. Details are not stored by this page.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={shareRegistration} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="olympiad-student-name">Student name</Label>
              <Input id="olympiad-student-name" name="studentName" autoComplete="name" required maxLength={100} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="olympiad-grade">Class / grade</Label>
                <Input id="olympiad-grade" name="grade" required maxLength={30} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="olympiad-level">Level</Label>
                <Select name="level" required>
                  <SelectTrigger id="olympiad-level"><SelectValue placeholder="Choose a level" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Intermediate">Intermediate</SelectItem>
                    <SelectItem value="Advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="olympiad-school">School <span className="font-normal text-muted-foreground">(optional)</span></Label>
              <Input id="olympiad-school" name="school" autoComplete="organization" maxLength={120} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="olympiad-guardian-phone">Parent / guardian contact</Label>
              <Input id="olympiad-guardian-phone" name="guardianPhone" type="tel" autoComplete="tel" required maxLength={30} />
            </div>
            {shareMessage && <p role="status" className="rounded-md border border-border bg-muted/50 p-3 text-sm text-muted-foreground">{shareMessage}</p>}
            <Button type="submit" className="w-full">
              <Send className="h-4 w-4" /> Share registration details
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default StaminacOlympiad;