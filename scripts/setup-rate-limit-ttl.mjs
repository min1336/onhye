import { getGoogleClient } from '../server/google-auth.mjs';
const project = process.env.GOOGLE_CLOUD_PROJECT;
if (!project || project !== process.env.ONHYE_APPROVED_GCP_PROJECT) throw new Error('GOOGLE_CLOUD_PROJECT가 ONHYE_APPROVED_GCP_PROJECT와 다르거나 비어 있습니다.');
try {
const client = await getGoogleClient(project);
const url = `https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/collectionGroups/onhye_rate_limits/fields/expiresAt`;
const current = (await client.request({ url, retry: false, timeout: 15000 })).data;
if (!['ACTIVE', 'CREATING'].includes(current.ttlConfig?.state)) {
  await client.request({ url: url + '?updateMask=ttlConfig', method: 'PATCH', data: { ttlConfig: {} }, retry: false, timeout: 15000 });
}
const field = (await client.request({ url, retry: false, timeout: 15000 })).data;
console.log(JSON.stringify({ collectionGroup: 'onhye_rate_limits', ttl: field.ttlConfig?.state || 'operation requested' }));

} catch (error) { console.error(JSON.stringify({ operation: 'rate-limit-ttl', status: error.response?.status || null })); process.exitCode = 1; }
