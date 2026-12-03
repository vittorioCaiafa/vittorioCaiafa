import { readFileSync, writeFileSync } from 'node:fs';

const jobs = [
  { company: 'Centinel', logo: 'centinel.jpg', url: 'https://centinel.finance/', role: 'Full-Stack Software Engineer', start: [2026, 10] },
  { company: 'OptiTask', logo: 'optitask.png', url: 'https://landing.opti-task.com/', role: 'Full-Stack Software Developer', start: [2025, 9] },
  { company: 'SNP Group', logo: 'snp.png', url: 'https://www.snpgroup.com/', role: 'SAP Cutover Specialist', start: [2024, 4] },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

// Counts the start month itself, the way LinkedIn shows tenure.
function tenure([year, month], now) {
  const total = (now.getUTCFullYear() - year) * 12 + (now.getUTCMonth() + 1 - month) + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  return [years && plural(years, 'yr', 'yrs'), months && plural(months, 'mo', 'mos')].filter(Boolean).join(' ');
}

const now = new Date();
const rows = jobs.map(
  (j) =>
    `| <img src="assets/logos/${j.logo}" width="16" height="16" align="center" alt=""> [${j.company}](${j.url}) | ${j.role} | ${MONTHS[j.start[1] - 1]} ${j.start[0]} | ${tenure(j.start, now)} |`,
);
const table = ['| Company | Role | Since | Time |', '|---|---|---|---|', ...rows].join('\n');

const readme = readFileSync('README.md', 'utf8');
const next = readme.replace(
  /<!-- JOBS:START -->[\s\S]*<!-- JOBS:END -->/,
  `<!-- JOBS:START -->\n${table}\n<!-- JOBS:END -->`,
);
writeFileSync('README.md', next);
