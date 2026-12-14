const fs = require('fs');

// the grader mounts exactly one file in /input, named <id>.in
const fileName = fs.readdirSync('/input')[0];
const id = fileName.slice(0, -3);
const text = fs.readFileSync('/input/' + fileName, 'utf8');

const lines = text.split('\n');
const total = Number(lines[0]);
const answers = [];

for (let k = 1; k <= total; k++) {
  const line = lines[k];
  let encoded = '';
  let start = 0;
  while (start < line.length) {
    let end = start;
    while (end < line.length && line[end] === line[start]) end++;
    encoded += (end - start) + line[start];
    start = end;
  }
  answers.push(encoded);
}

fs.writeFileSync('/output/' + id + '.out', answers.join('\n') + '\n');
