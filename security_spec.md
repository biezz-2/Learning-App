# Security Specification — Learning Web Firestore Rules

## 1. Data Invariants
1. **Strict Ownership**: Every document under `/users/{userId}` and its subcollections (`dailyActivity`, `lessonProgress`, `quizAttempts`, `flashcardMastery`, `notes`, `aiQuizzes`, `uploadedQuizzes`, `lksMaterials`) can only be read or modified by an authenticated, email-verified user whose `request.auth.uid == userId`.
2. **No Cross-User Access**: Reading, listing, creating, updating, or deleting any path under `/users/{otherUid}/**` is always `PERMISSION_DENIED`.
3. **No PII Leakage or Raw Image Storage**: Email addresses are never stored in `/users/{userId}`. Raw base64 images from LKS/question uploads are never persisted in Firestore; only structured text, summaries, and compact RAG chunks/embeddings with strict array/string caps are stored.
4. **Master Gate Relational Sync**: Every subcollection write checks that the parent `/users/{userId}` document exists (or existsAfter during atomic merge batches).
5. **Strict Schema & No Shadow Fields**: Every write validates `keys().hasOnly(...)` and `keys().hasAll(...)` (on create) and `affectedKeys().hasOnly(...)` (on update), plus strict `.size()` bounds on every string and array (`uploadedQuizzes.questions` 1..30, `lksMaterials.chunks` 1..24, `pageCount` 1..10).
6. **ID Hardening**: Single-document operations validate path IDs with regex (`^[a-z0-9\-]{3,60}$` for lessons/chapters, `^\d{4}-\d{2}-\d{2}$` for dates, `^[a-zA-Z0-9_\-]{3,128}$` for attempt/quiz/material IDs).
7. **Temporal & Immutability Integrity**: `uid`, `createdAt`, `attemptId`, `lessonId`, `chapterId`, `quizId`, and `materialId` are immutable after creation; `createdAt` / `updatedAt` timestamps must equal `request.time`.
8. **Secure List Queries**: `allow list` rules explicitly check `resource.data.uid == request.auth.uid` without `get()`/`exists()`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Cross-User Read**: User A reads `/users/userB/lksMaterials/lks_123` -> DENIED.
2. **Cross-User Write**: User A writes `/users/userB/uploadedQuizzes/upq_123` -> DENIED.
3. **Identity Spoofing**: User A creates `/users/userA/lksMaterials/lks_123` with `uid: "userB"` -> DENIED.
4. **Shadow Field Injection**: User A creates `/users/userA/lksMaterials/lks_123` with extra `rawImageBase64` field -> DENIED.
5. **Email / PII Injection**: User A adds `email: "test@example.com"` to `/users/userA` -> DENIED.
6. **Unverified Email Write**: Authenticated user with `email_verified: false` writes `/users/userA/uploadedQuizzes/upq_123` -> DENIED.
7. **Size Overflow**: User A writes `notes` with 2500-char `text`, or `lksMaterials` with >24 chunks, or `uploadedQuizzes` with >30 questions -> DENIED.
8. **Path ID Poisoning**: User A writes `/users/userA/lessonProgress/../../evil` or 200-char ID -> DENIED.
9. **Range Violation (Daily Goal / Page Count)**: User A updates `dailyGoalSessions: 99` or creates `lksMaterials` with `pageCount: 50` -> DENIED.
10. **Invalid Enum**: User A creates `uploadedQuizzes` with `sourceType: "executable"` -> DENIED.
11. **Immutable `createdAt` Tampering**: User A updates `/users/userA/lksMaterials/lks_123` changing `createdAt` -> DENIED.
12. **Client-Forged Timestamp**: User A creates `uploadedQuizzes` or `lksMaterials` with arbitrary past `createdAt` != `request.time` -> DENIED.
