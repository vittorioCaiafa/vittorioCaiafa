import { readFileSync, writeFileSync } from 'node:fs';

// end: [year, month] once a job finishes; leave it out while it is current.
const jobs = [
  { company: 'Centinel', logo: 'centinel.jpg', url: 'https://centinel.finance/', role: 'Full-Stack Software Engineer', start: [2026, 10] },
  { company: 'OptiTask', logo: 'optitask.png', url: 'https://landing.opti-task.com/', role: 'Full-Stack Software Developer', start: [2025, 9] },
  { company: 'SNP Group', logo: 'snp.png', url: 'https://www.snpgroup.com/', role: 'SAP Cutover Specialist', start: [2024, 4] },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

// Counts the start month itself, the way LinkedIn shows tenure.
function tenure([year, month], [toYear, toMonth]) {
  const total = (toYear - year) * 12 + (toMonth - month) + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  return [years && plural(years, 'yr', 'yrs'), months && plural(months, 'mo', 'mos')].filter(Boolean).join(' ');
}

const now = new Date();
const today = [now.getUTCFullYear(), now.getUTCMonth() + 1];
const label = ([y, m]) => `${MONTHS[m - 1]} ${y}`;
const rows = jobs.map(
  (j) =>
    `| <img src="assets/logos/${j.logo}" width="16" height="16" align="center" alt=""> [${j.company}](${j.url}) | ${j.role} | ${label(j.start)} | ${j.end ? label(j.end) : '**Present**'} | ${tenure(j.start, j.end ?? today)} |`,
);
const table = ['| Company | Role | Since | Until | Time |', '|---|---|---|---|---|', ...rows].join('\n');

const readme = readFileSync('README.md', 'utf8');
const next = readme.replace(
  /<!-- JOBS:START -->[\s\S]*<!-- JOBS:END -->/,
  `<!-- JOBS:START -->\n${table}\n<!-- JOBS:END -->`,
);
writeFileSync('README.md', next);
