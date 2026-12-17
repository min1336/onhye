import { spawnSync } from 'node:child_process';
const scope = process.env.ONHYE_VERCEL_SCOPE;
if (!scope) throw new Error('ONHYE_VERCEL_SCOPE가 비어 있습니다.');
const result = spawnSync('vercel', ['deploy', '--prod', '--project', 'onhye', '--scope', scope], { stdio: 'inherit' });
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
