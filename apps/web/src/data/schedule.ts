export type ScheduleCategory =
  | 'registration'
  | 'opening'
  | 'hacking'
  | 'break'
  | 'mentorship'
  | 'checkin'
  | 'submission'
  | 'presentation'
  | 'judging'
  | 'closing';

export interface ScheduleEvent {
  id: string;
  time: string;
  category: ScheduleCategory;
  categoryLabel: string;
  title: string;
  desc: string;
  icon: string;
  startIso: string;
  endIso: string;
}

export interface DaySchedule {
  dayNumber: '01' | '02';
  dayTitle: string;
  dateStr: string;
  fullDate: string;
  isConfirmed: boolean;
  events: ScheduleEvent[];
}

export const HACKMATRIX_SCHEDULE: DaySchedule[] = [
  {
    dayNumber: '01',
    dayTitle: 'DAY ONE',
    dateStr: '13 AUGUST 2026',
    fullDate: 'Thursday, 13th August 2026',
    isConfirmed: true,
    events: [
      {
        id: 'd1-e1',
        time: '08:30 AM – 09:30 AM',
        category: 'registration',
        categoryLabel: 'Registration',
        title: 'Participant Check-in & Desk Registration',
        desc: 'Verification of registered teams, kit distribution, and venue seating allocation.',
        icon: 'QrCode',
        startIso: '2026-08-13T08:30:00+05:30',
        endIso: '2026-08-13T09:30:00+05:30',
      },
      {
        id: 'd1-e2',
        time: '09:30 AM – 10:30 AM',
        category: 'opening',
        categoryLabel: 'Opening',
        title: 'Grand Inauguration & Keynote',
        desc: 'Opening remarks by VIIT dignitaries, the Department of AI&DS HoD, Matrix Club and IEEE representatives.',
        icon: 'Mic2',
        startIso: '2026-08-13T09:30:00+05:30',
        endIso: '2026-08-13T10:30:00+05:30',
      },
      {
        id: 'd1-e3',
        time: '10:30 AM – 01:00 PM',
        category: 'hacking',
        categoryLabel: 'Hacking',
        title: 'Hacking Phase 1 Begins',
        desc: 'Teams commence problem statement selection, architecture design and coding.',
        icon: 'Code2',
        startIso: '2026-08-13T10:30:00+05:30',
        endIso: '2026-08-13T13:00:00+05:30',
      },
      {
        id: 'd1-e4',
        time: '01:00 PM – 01:45 PM',
        category: 'break',
        categoryLabel: 'Break',
        title: 'Networking & Lunch Break',
        desc: 'Refuel and interact with fellow participating teams and domain mentors.',
        icon: 'Coffee',
        startIso: '2026-08-13T13:00:00+05:30',
        endIso: '2026-08-13T13:45:00+05:30',
      },
      {
        id: 'd1-e5',
        time: '01:45 PM – 03:30 PM',
        category: 'mentorship',
        categoryLabel: 'Mentorship',
        title: 'Mentorship Checkpoint 1 & Sprint',
        desc: 'Faculty and domain experts review initial prototypes and technical direction.',
        icon: 'Users',
        startIso: '2026-08-13T13:45:00+05:30',
        endIso: '2026-08-13T15:30:00+05:30',
      },
    ],
  },
  {
    dayNumber: '02',
    dayTitle: 'DAY TWO',
    dateStr: '14 AUGUST 2026',
    fullDate: 'Friday, 14th August 2026',
    isConfirmed: false, // PROPOSED flow until organizer confirmation
    events: [
      {
        id: 'd2-e1',
        time: '08:30 AM – 09:00 AM',
        category: 'checkin',
        categoryLabel: 'Check-in',
        title: 'Day 2 Check-in & Build Restart',
        desc: 'Teams reconvene, review progress and prepare for the final development sprint.',
        icon: 'BadgeCheck',
        startIso: '2026-08-14T08:30:00+05:30',
        endIso: '2026-08-14T09:00:00+05:30',
      },
      {
        id: 'd2-e2',
        time: '09:00 AM – 11:00 AM',
        category: 'hacking',
        categoryLabel: 'Hacking',
        title: 'Final Build Sprint',
        desc: 'Teams refine their solutions, integrate final features and prepare projects for evaluation.',
        icon: 'Terminal',
        startIso: '2026-08-14T09:00:00+05:30',
        endIso: '2026-08-14T11:00:00+05:30',
      },
      {
        id: 'd2-e3',
        time: '11:00 AM – 12:00 PM',
        category: 'mentorship',
        categoryLabel: 'Mentorship',
        title: 'Final Mentorship & Technical Review',
        desc: 'Mentors provide final technical feedback before project submission.',
        icon: 'Lightbulb',
        startIso: '2026-08-14T11:00:00+05:30',
        endIso: '2026-08-14T12:00:00+05:30',
      },
      {
        id: 'd2-e4',
        time: '12:00 PM – 12:30 PM',
        category: 'submission',
        categoryLabel: 'Submission',
        title: 'Project Submission Deadline',
        desc: 'Teams finalize project documentation, demonstrations and required submission materials.',
        icon: 'Upload',
        startIso: '2026-08-14T12:00:00+05:30',
        endIso: '2026-08-14T12:30:00+05:30',
      },
      {
        id: 'd2-e5',
        time: '12:30 PM – 01:15 PM',
        category: 'break',
        categoryLabel: 'Break',
        title: 'Lunch & Evaluation Break',
        desc: 'A short break while teams prepare for final presentations.',
        icon: 'Coffee',
        startIso: '2026-08-14T12:30:00+05:30',
        endIso: '2026-08-14T13:15:00+05:30',
      },
      {
        id: 'd2-e6',
        time: '01:15 PM – 02:45 PM',
        category: 'presentation',
        categoryLabel: 'Presentation',
        title: 'Final Project Showcase',
        desc: 'Teams present their solutions, demonstrate prototypes and explain impact to the jury panel.',
        icon: 'Presentation',
        startIso: '2026-08-14T13:15:00+05:30',
        endIso: '2026-08-14T14:45:00+05:30',
      },
      {
        id: 'd2-e7',
        time: '02:45 PM – 03:15 PM',
        category: 'judging',
        categoryLabel: 'Judging',
        title: 'Final Evaluation',
        desc: 'Judges evaluate participating projects according to official evaluation criteria.',
        icon: 'Target',
        startIso: '2026-08-14T14:45:00+05:30',
        endIso: '2026-08-14T15:15:00+05:30',
      },
      {
        id: 'd2-e8',
        time: '03:15 PM – 03:30 PM',
        category: 'closing',
        categoryLabel: 'Closing',
        title: 'Closing Ceremony & Winner Announcement',
        desc: 'Celebrate participating teams, recognize outstanding solutions and conclude HackMatrix 1.0.',
        icon: 'Trophy',
        startIso: '2026-08-14T15:15:00+05:30',
        endIso: '2026-08-14T15:30:00+05:30',
      },
    ],
  },
];
