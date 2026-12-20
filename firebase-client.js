// Configuració pública del SDK web; no conté credencials d'administració.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import { initializeAppCheck, ReCaptchaEnterpriseProvider, getToken } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app-check.js';
import { getFirestore, collection, addDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
const config = {
 apiKey: 'AIzaSyBKRCAqCH5Nun6YwlV_g_tN_DZ9gwmhq0E',
 authDomain: 'futbol-base-formatiu.firebaseapp.com',
 projectId: 'futbol-base-formatiu',
 storageBucket: 'futbol-base-formatiu.firebasestorage.app',
 messagingSenderId: '296586674058',
 appId: '1:296586674058:web:092d8e70359d898866d273'
};
export const PUBLIC_USAGE_ENABLED = false;
export const ADMIN_UID = '7DWM4C4QmEgGKSHMnxDCKSfFm0K2';
const app = initializeApp(config);
export const appCheck = initializeAppCheck(app, {
 provider: new ReCaptchaEnterpriseProvider('6LfbK0wuAAAAABrsm3_ydeoVSwPifQd3KYyU1OXm'),
isTokenAutoRefreshEnabled: false
});
export const db = getFirestore(app);
export const auth = getAuth(app);
export async function recordUsage(event, profile='none', source='web', test=false, maySend=null) {
  const allowed = () => test
    ? auth.currentUser?.uid === ADMIN_UID
    : PUBLIC_USAGE_ENABLED && typeof maySend === 'function' && maySend() === true;

  if (!allowed()) return false;
  if (!['page_view','start','report_generated'].includes(event)) return false;

  profile = profile === 'coord' ? 'coordinator' : profile;

  if (event === 'page_view') profile = 'none';
  else if (!['club','coach','coordinator'].includes(profile)) return false;

  if (!['qr','web'].includes(source)) return false;

  await getToken(appCheck);

  if (!allowed()) return false;

  await addDoc(collection(db,'usage_events'), {
    event,
    profile,
    source,
    createdAt: serverTimestamp()
  });

  return true;
}
