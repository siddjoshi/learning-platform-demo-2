import type { Course } from '../../types/course';

import { gettingStartedCourse } from './getting-started';
import { copilotChatCourse } from './copilot-chat';
import { agentModeCourse } from './agent-mode';
import { codingAgentCourse } from './coding-agent';
import { copilotCliCourse } from './copilot-cli';
import { extensionsCourse } from './extensions';
import { mcpServersCourse } from './mcp-servers';
import { codeReviewCourse } from './code-review';
import { copilotWorkspaceCourse } from './copilot-workspace';
import { advancedTipsCourse } from './advanced-tips';

export const allCourses: Course[] = [
  gettingStartedCourse,
  copilotChatCourse,
  agentModeCourse,
  codingAgentCourse,
  copilotCliCourse,
  extensionsCourse,
  mcpServersCourse,
  codeReviewCourse,
  copilotWorkspaceCourse,
  advancedTipsCourse,
];
