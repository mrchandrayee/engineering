# Learning Module

## Scope
Tutorials, engineering courses, video lessons, trainer profiles, personal coaching, training programs, student progress, assessments and certificates.

## Initial vertical slices
1. Public tutorial catalogue with categories, search and article detail.
2. Course catalogue with curriculum and lesson metadata.
3. Learner enrolment and a student dashboard.
4. Lesson playback with progress/resume, chapter metadata, notes and bookmarks.
5. Trainer profile and booking request workflow.
6. Training program with batches, roster and attendance.
7. Quizzes/assignments and certificate issuance.

## Core entities
Tutorial, TutorialCategory, Course, CourseSection, Lesson, MediaAsset, Enrolment, LessonProgress, Bookmark, TrainerProfile, TrainerAvailability, Booking, TrainingProgram, Batch, BatchMembership, Attendance, Assessment, Question, Submission and Certificate.

## Media access
Store media in private object storage. Authorize playback against public publication status or active enrolment/tenant membership, then issue short-lived signed playback URLs. Do not expose raw storage keys or permanent private video URLs.

## Learning integrity
Track progress per learner and lesson. Certificate eligibility must be computed from explicit completion/assessment rules, not from a client-side flag.
