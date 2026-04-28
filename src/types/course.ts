export interface Step {
  id: string;
  title: string;
  content: string;
  code?: {
    language: string;
    snippet: string;
  };
  exercise?: {
    prompt: string;
    hint?: string;
  };
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  duration: string;
  steps: Step[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  icon: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  lessons: Lesson[];
  tags: string[];
}

export interface UserProgress {
  completedSteps: Record<string, string[]>; // courseId -> stepIds[]
  lastAccessed: Record<string, string>;     // courseId -> lessonId
  startedAt: Record<string, number>;        // courseId -> timestamp
}
