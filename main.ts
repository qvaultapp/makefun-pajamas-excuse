// Pajamas all day: one line, nothing else. Revised guard below.
const fs = require('fs');
const path = require('path');
const sentence = "I'm not wearing pajamas all day — I dressed for the job I want, and the job I want is a nap with benefits.";
function writeSentence(text) {
  if (!text || text !== text.trim()) throw new Error('sentence must be non-empty with no stray padding');
  if (text.length > 200) throw new Error('sentence over 200 characters');
  if (text.includes('\n') || text.includes('\r')) throw new Error('sentence must be one line');
  const dir = process.env.OUTPUT_DIR || '/output';
  try {
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'entry.txt'), text, 'utf8');
    fs.writeFileSync(path.join(dir, 'output.txt'), text, 'utf8');
    return dir;
  } catch (err) {
    const fallback = path.join(process.cwd(), 'output');
    fs.mkdirSync(fallback, { recursive: true });
    fs.writeFileSync(path.join(fallback, 'entry.txt'), text, 'utf8');
    fs.writeFileSync(path.join(fallback, 'output.txt'), text, 'utf8');
    return fallback;
  }
}
const dir = writeSentence(sentence);
console.log(`entry written to ${dir} (${sentence.length} characters)`);
