import fs from 'fs';
import path from 'path';

const questionsDir = path.resolve(process.cwd(), 'src/lib/data/questions');
const files = fs.readdirSync(questionsDir).filter(f => f.endsWith('.ts'));

for (const file of files) {
  const filePath = path.join(questionsDir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Collapse multiple consecutive "difficultySource": "heuristic" into a single one
  content = content.replace(/((\r?\n\s*"difficultySource":\s*"heuristic",?)+)/g, '\n    "difficultySource": "heuristic",');

  fs.writeFileSync(filePath, content, 'utf8');
}

console.log('Cleaned duplicate difficultySource keys in all question files.');
