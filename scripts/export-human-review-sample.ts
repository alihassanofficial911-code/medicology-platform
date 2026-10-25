import fs from 'fs';
import path from 'path';
import { subjects, allQuestions } from '../src/lib/sample-data';
import { Question } from '../src/lib/types';

/**
 * Script to export 10 random questions from each of the 16 medical subjects (160 total questions)
 * into a structured Markdown document for independent human medical peer review.
 */

function getRandomSample<T>(array: T[], size: number): T[] {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, size);
}

function generateMarkdownReviewSample() {
  const outputPath = path.resolve(process.cwd(), 'questions-review-sample.md');
  const dateStr = new Date().toISOString().split('T')[0];

  let md = `# عينة المراجعة الطبية البشرية المستقلة (160 سؤالاً)
**تاريخ التصدير:** ${dateStr}  
**الغرض:** مراجعة بشرية مستقلة من أطباء وأساتذة كليات الطب لعينات عشوائية (10 أسئلة لكل مادة من الـ 16 مادة) قبل الإطلاق.

---

## إرشادات المراجع الطبي
لكل سؤال في هذه الوثيقة:
1. تحقق من صحة نص السؤال العلمي واللغوي.
2. تأكد من أن خياراً واحداً فقط صحيح بدون لبس.
3. راجع الشرح الطبي وتوافقه مع المراجع العالمية المعتمدة.
4. وقّع بالموافقة (معتمد / مرفوض / يتطلب تعديل) في الجدول المخصص.

---

`;

  let globalIndex = 1;
  const letters = ['أ', 'ب', 'ج', 'د', 'هـ'];

  for (const subject of subjects) {
    const subjectQuestions = allQuestions.filter((q) => q.subjectId === subject.id);
    const sample = getRandomSample(subjectQuestions, 10);

    md += `## ${subject.nameAr} (${subject.nameEn}) - المستوى: السنة ${subject.yearLevel}\n`;
    md += `*إجمالي أسئلة المادة في البنك: ${subjectQuestions.length} سؤال | حجم العينة: ${sample.length} أسئلة*\n\n`;

    sample.forEach((q, sIdx) => {
      const correctOptionText = q.options[q.correctAnswer] || 'غير محدد';
      const difficultyLabel = q.difficulty === 'easy' ? 'سهل (تقديري)' : q.difficulty === 'medium' ? 'متوسط (تقديري)' : 'صعب (تقديري)';

      md += `### [${globalIndex}] سؤال ${sIdx + 1}: ${q.id} (الفصل: ${q.chapterId})\n`;
      md += `- **نوع السؤال:** \`${q.type}\` | **الصعوبة:** \`${difficultyLabel}\` | **مصدر الصعوبة:** \`${q.difficultySource || 'heuristic'}\`\n`;
      md += `- **نص السؤال:**\n  > ${q.text.replace(/\n/g, '\n  > ')}\n\n`;

      md += `- **الخيارات:**\n`;
      q.options.forEach((opt, optIdx) => {
        const isCorrect = optIdx === q.correctAnswer;
        md += `  - **${letters[optIdx] || optIdx + 1})** ${opt} ${isCorrect ? '*(الإجابة الصحيحة)*' : ''}\n`;
      });

      md += `\n- **الإجابة الصحيحة:** ${letters[q.correctAnswer] || q.correctAnswer + 1}) ${correctOptionText}\n`;
      md += `- **الشرح والتفسير الطبي:**\n  ${q.explanation || 'لا يوجد شرح مضاف'}\n`;
      md += `- **المرجع العلمي المذكور:** \`${q.reference || 'غير محدد'}\`\n\n`;

      md += `| حقل المراجعة | القيمة المدخلة |\n`;
      md += `| :--- | :--- |\n`;
      md += `| **اسم المراجع الطبي** | ____________________ |\n`;
      md += `| **الدرجة العلمية والجامعة** | ____________________ |\n`;
      md += `| **قرار المراجعة** | [ ] معتمد (Approved) &nbsp;&nbsp; [ ] يحتاج تعديل (In Review) &nbsp;&nbsp; [ ] مرفوض (Rejected) |\n`;
      md += `| **ملاحظات المراجع** | __________________________________________________ |\n`;
      md += `| **تاريخ المراجعة** | ____ / ____ / 2026 |\n\n`;
      md += `---\n\n`;

      globalIndex++;
    });
  }

  fs.writeFileSync(outputPath, md, 'utf8');
  console.log(`Successfully generated ${outputPath} with ${globalIndex - 1} questions across ${subjects.length} subjects.`);
}

generateMarkdownReviewSample();
