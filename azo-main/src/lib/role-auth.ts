import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { getFirebaseAuth } from '@/lib/firebase';
import { apiClient } from '@/lib/api-client';

export type AppRole = 'ADMIN' | 'SALESMAN' | 'AFFILIATE' | 'OUTLET';

export const ROLE_REDIRECT: Record<AppRole, string> = {
  ADMIN: '/admin/dashboard',
  SALESMAN: '/salesman/dashboard',
  AFFILIATE: '/affiliate/dashboard',
  OUTLET: '/outlet/dashboard',
};

const DEMO_TOKEN_KEY = 'azo_demo_token';

function isDemoMode() {
  return process.env.NEXT_PUBLIC_USE_DEMO_AUTH === 'true';
}

export async function loginWithRole(params: {
  email: string;
  password: string;
  role: AppRole;
  name?: string;
}) {
  const { email, password, role, name } = params;

  if (isDemoMode()) {
    const result = await apiClient<{
      data: { token: string; user: { uid: string; email: string; role: AppRole } };
    }>('/api/users/demo-login', {
      method: 'POST',
      body: JSON.stringify({ email, password, role, name }),
    });

    if (typeof window !== 'undefined') {
      localStorage.setItem(DEMO_TOKEN_KEY, result.data.token);
      localStorage.setItem('azo_demo_user', JSON.stringify(result.data.user));
    }

    return {
      token: result.data.token,
      user: result.data.user,
      redirectTo: ROLE_REDIRECT[role],
    };
  }

  const auth = getFirebaseAuth();
  const credential = await signInWithEmailAndPassword(auth, email, password);
  const token = await credential.user.getIdToken();

  await apiClient('/api/users/sync', {
    method: 'POST',
    token,
    body: JSON.stringify({ name }),
  });

  await apiClient('/api/users/verify-role', {
    method: 'POST',
    token,
    body: JSON.stringify({ requiredRole: role }),
  });

  return {
    token,
    user: credential.user,
    redirectTo: ROLE_REDIRECT[role],
  };
}

export async function logoutRoleSession() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(DEMO_TOKEN_KEY);
    localStorage.removeItem('azo_demo_user');
  }

  if (isDemoMode()) return;

  const auth = getFirebaseAuth();
  await signOut(auth);
}
