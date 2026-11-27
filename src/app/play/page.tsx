'use client';

import { useGameStore } from '@/stores/gameStore';
import {
  ParentOnboarding,
  ChildWelcome,
  WarmUp,
  Assessment,
  Reveal,
  ParentResults,
  WorldMap,
  Lesson,
  LessonEnd,
  Wordbook,
  Gate,
  Snapshot,
} from '@/screens';

export default function PlayPage() {
  const { screen, calmMode } = useGameStore();

  if (typeof document !== 'undefined') {
    if (calmMode) {
      document.documentElement.classList.add('reduce-motion');
    } else {
      document.documentElement.classList.remove('reduce-motion');
    }
  }

  switch (screen) {
    case 'intro':
    case 'name':
    case 'age':
    case 'email':
      return <ParentOnboarding />;
    case 'welcome':
      return <ChildWelcome />;
    case 'warmup':
      return <WarmUp />;
    case 'assess':
      return <Assessment />;
    case 'reveal':
      return <Reveal />;
    case 'results':
      return <ParentResults />;
    case 'map':
      return <WorldMap />;
    case 'lesson':
      return <Lesson />;
    case 'end':
      return <LessonEnd />;
    case 'wordbook':
      return <Wordbook />;
    case 'gate':
      return <Gate />;
    case 'snapshot':
    case 'report':
      return <Snapshot />;
    default:
      return <ParentOnboarding />;
  }
}
