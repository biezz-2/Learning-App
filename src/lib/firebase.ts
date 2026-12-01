import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  deleteUser,
  getAuth,
  getRedirectResult,
  GoogleAuthProvider,
  reauthenticateWithPopup,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type User,
} from 'firebase/auth';
import {
  doc,
  getDocFromServer,
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  type Firestore,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

function createFirestoreInstance(): Firestore {
  try {
    return initializeFirestore(
      app,
      {
        localCache: persistentLocalCache({
          tabManager: persistentMultipleTabManager(),
        }),
      },
      firebaseConfig.firestoreDatabaseId
    );
  } catch {
    return getFirestore(app, firebaseConfig.firestoreDatabaseId);
  }
}

export const db: Firestore = createFirestoreInstance();
export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: Array<{
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }>;
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData.map((provider) => ({
          providerId: provider.providerId,
          displayName: provider.displayName,
          email: provider.email,
          photoUrl: provider.photoURL,
        })) ?? [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testFirestoreConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration (client offline).');
    }
    // Permission error on test/connection is expected under default-deny rules.
  }
}

/**
 * Mendeteksi in-app browser (WhatsApp, Instagram, TikTok, Line, Facebook)
 * yang umumnya memblokir Google OAuth popup/redirect.
 */
export function isInAppBrowser(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return /(FBAN|FBAV|Instagram|Line\/|Musical_ly|TikTok|BytedanceWebview|WhatsApp|Snapchat)/i.test(ua);
}

export async function completePendingRedirectSignIn(): Promise<User | null> {
  try {
    const result = await getRedirectResult(auth);
    return result?.user ?? null;
  } catch (err) {
    console.warn('Redirect sign-in check failed:', err);
    return null;
  }
}

export async function signInWithGoogleSmart(): Promise<{ redirected: boolean; user: User | null }> {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return { redirected: false, user: result.user };
  } catch (err) {
    const code =
      typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code?: unknown }).code)
        : '';
    if (
      code === 'auth/popup-blocked' ||
      code === 'auth/operation-not-supported-in-this-environment'
    ) {
      await signInWithRedirect(auth, googleProvider);
      return { redirected: true, user: null };
    }
    throw err;
  }
}

export async function reauthenticateCurrentUser(): Promise<void> {
  if (!auth.currentUser) {
    throw new Error('Tidak ada akun aktif untuk diverifikasi ulang.');
  }
  await reauthenticateWithPopup(auth.currentUser, googleProvider);
}

export async function signOutFirebase(): Promise<void> {
  await signOut(auth);
}

export async function deleteCurrentAuthUser(): Promise<void> {
  if (!auth.currentUser) return;
  await deleteUser(auth.currentUser);
}

export function mapAuthErrorIndonesian(err: unknown): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code)
      : '';
  switch (code) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Jendela masuk Google ditutup sebelum selesai. Coba lagi saat kamu siap.';
    case 'auth/popup-blocked':
      return 'Browser memblokir jendela pop-up. Mengalihkan ke halaman masuk Google...';
    case 'auth/network-request-failed':
      return 'Koneksi internet terputus. Periksa jaringanmu lalu coba masuk kembali.';
    case 'auth/unauthorized-domain':
      return 'Domain aplikasi belum diizinkan pada konfigurasi Firebase Authentication.';
    case 'auth/requires-recent-login':
      return 'Demi keamanan, silakan verifikasi ulang akun Google kamu terlebih dahulu.';
    default:
      return err instanceof Error && err.message
        ? err.message
        : 'Gagal masuk dengan Google. Silakan coba beberapa saat lagi.';
  }
}
