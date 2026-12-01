import katex from 'katex';
import 'katex/contrib/mhchem';
import { ALL_MVP_CHAPTER_IDS, SUBJECTS_META } from '../src/config/examConfig.js';
import type { SubjectBundle } from '../src/types/learning.js';
import { matBundle } from '../src/content/subjects/mat.js';
import { lbiBundle } from '../src/content/subjects/lbi.js';
import { puBundle } from '../src/content/subjects/pu.js';
import { fisBundle } from '../src/content/subjects/fis.js';
import { kimBundle } from '../src/content/subjects/kim.js';
import { bioBundle } from '../src/content/subjects/bio.js';
import { mtkwBundle } from '../src/content/subjects/mtkw.js';
import { mtklBundle } from '../src/content/subjects/mtkl.js';
import { paiBundle } from '../src/content/subjects/pai.js';
import { sosBundle } from '../src/content/subjects/sos.js';
import { biopBundle } from '../src/content/subjects/biop.js';
import { infBundle } from '../src/content/subjects/inf.js';

const BUNDLES: SubjectBundle[] = [
  matBundle,
  lbiBundle,
  puBundle,
  fisBundle,
  kimBundle,
  bioBundle,
  mtkwBundle,
  mtklBundle,
  paiBundle,
  sosBundle,
  biopBundle,
  infBundle,
];

function extractInlineAndDisplayTex(text: string): string[] {
  const formulas: string[] = [];
  const blockRegex = /\$\$([\s\S]+?)\$\$/g;
  let remaining = text.replace(blockRegex, (_m, inner: string) => {
    formulas.push(inner.trim());
    return ' ';
  });
  const inlineRegex = /\$([^$\n]+?)\$/g;
  remaining = remaining.replace(inlineRegex, (_m, inner: string) => {
    formulas.push(inner.trim());
    return ' ';
  });
  void remaining;
  return formulas;
}

function validateTex(tex: string, context: string, errors: string[]): void {
  try {
    katex.renderToString(tex, {
      throwOnError: true,
      strict: 'ignore',
      output: 'htmlAndMathml',
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    errors.push(`[KaTeX] ${context}: "${tex}" -> ${msg}`);
  }
}

function main(): void {
  const errors: string[] = [];
  const chapterIds = new Set<string>();
  const questionIds = new Set<string>();
  const flashcardIds = new Set<string>();
  const exampleIds = new Set<string>();

  if (BUNDLES.length !== SUBJECTS_META.length) {
    errors.push(`Expected ${SUBJECTS_META.length} subject bundles, got ${BUNDLES.length}`);
  }

  for (const bundle of BUNDLES) {
    for (const chapter of bundle.chapters) {
      if (!/^[a-z0-9-]{3,60}$/.test(chapter.id)) {
        errors.push(`Invalid chapter id format: ${chapter.id}`);
      }
      if (chapterIds.has(chapter.id)) {
        errors.push(`Duplicate chapter id: ${chapter.id}`);
      }
      chapterIds.add(chapter.id);

      const wordCount = chapter.sections
        .map((s) => s.body)
        .join(' ')
        .trim()
        .split(/\s+/).length;
      if (wordCount < 250) {
        errors.push(`Chapter ${chapter.id} reading text too short (${wordCount} words)`);
      }

      if (chapter.examples.length < 2) {
        errors.push(`Chapter ${chapter.id} needs >= 2 examples (got ${chapter.examples.length})`);
      }
      for (const ex of chapter.examples) {
        if (exampleIds.has(ex.id)) errors.push(`Duplicate example id: ${ex.id}`);
        exampleIds.add(ex.id);
        if (ex.steps.length < 3) {
          errors.push(`Example ${ex.id} needs >= 3 steps (got ${ex.steps.length})`);
        }
        for (const tex of extractInlineAndDisplayTex(
          [ex.stem, ex.hint, ex.takeaway, ...ex.steps].join(' ')
        )) {
          validateTex(tex, `example ${ex.id}`, errors);
        }
      }

      if (chapter.flashcards.length < 10) {
        errors.push(`Chapter ${chapter.id} needs >= 10 flashcards (got ${chapter.flashcards.length})`);
      }
      for (const fc of chapter.flashcards) {
        if (flashcardIds.has(fc.id)) errors.push(`Duplicate flashcard id: ${fc.id}`);
        flashcardIds.add(fc.id);
        for (const tex of extractInlineAndDisplayTex(`${fc.front} ${fc.back}`)) {
          validateTex(tex, `flashcard ${fc.id}`, errors);
        }
      }

      if (chapter.insights.length < 3) {
        errors.push(`Chapter ${chapter.id} needs >= 3 insights (got ${chapter.insights.length})`);
      }

      for (const f of chapter.keyFormulas) {
        validateTex(f.tex, `keyFormula ${chapter.id}/${f.label}`, errors);
      }

      for (const sec of chapter.sections) {
        for (const tex of extractInlineAndDisplayTex(sec.body)) {
          validateTex(tex, `section ${chapter.id}/${sec.heading}`, errors);
        }
      }

      const chapterQuestions = bundle.questions.filter((q) => q.chapterId === chapter.id);
      if (chapterQuestions.length < 10) {
        errors.push(`Chapter ${chapter.id} needs >= 10 questions (got ${chapterQuestions.length})`);
      }
      const counts = { mudah: 0, sedang: 0, hots: 0 };
      for (const q of chapterQuestions) {
        counts[q.difficulty] += 1;
      }
      if (counts.mudah < 3 || counts.sedang < 5 || counts.hots < 2) {
        errors.push(
          `Chapter ${chapter.id} difficulty quota mismatch: mudah=${counts.mudah}, sedang=${counts.sedang}, hots=${counts.hots}`
        );
      }
    }

    for (const q of bundle.questions) {
      if (!/^[a-z0-9-]{3,60}$/.test(q.id)) {
        errors.push(`Invalid question id format: ${q.id}`);
      }
      if (questionIds.has(q.id)) {
        errors.push(`Duplicate question id: ${q.id}`);
      }
      questionIds.add(q.id);

      if (q.options.length < 4 || q.options.length > 5) {
        errors.push(`Question ${q.id} must have 4-5 options (got ${q.options.length})`);
      }
      const uniqueOpts = new Set(q.options.map((o) => o.trim()));
      if (uniqueOpts.size !== q.options.length) {
        errors.push(`Question ${q.id} has duplicate options`);
      }
      if (q.answerIndex < 0 || q.answerIndex >= q.options.length) {
        errors.push(`Question ${q.id} answerIndex out of range: ${q.answerIndex}`);
      }
      if (q.explanationSteps.length < 2) {
        errors.push(`Question ${q.id} needs >= 2 explanationSteps`);
      }
      if (!q.topicTag.trim()) {
        errors.push(`Question ${q.id} missing topicTag`);
      }
      for (const tex of extractInlineAndDisplayTex(
        [q.stem, ...q.options, ...q.explanationSteps].join(' ')
      )) {
        validateTex(tex, `question ${q.id}`, errors);
      }
    }
  }

  for (const expectedId of ALL_MVP_CHAPTER_IDS) {
    if (!chapterIds.has(expectedId)) {
      errors.push(`Missing MVP chapter: ${expectedId}`);
    }
  }

  if (errors.length > 0) {
    console.error(`Content validation failed with ${errors.length} error(s):`);
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `Content validation passed: ${BUNDLES.length} subjects, ${chapterIds.size} chapters, ${questionIds.size} questions, ${flashcardIds.size} flashcards, ${exampleIds.size} worked examples (all KaTeX + mhchem parsed cleanly).`
  );
}

main();
