import { expect, test } from '@playwright/test';

test('staff sign-in shows only public metadata and fits on a narrow screen', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto('/login');
  await expect(page).toHaveTitle(/Staff sign-in.*P DAV Public School/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Authorized staff/);
  await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Sign in securely' })).toBeVisible();
  await expect(page.getByRole('contentinfo')).toContainText('P DAV Public School');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
});

test('mobile staff can use grouped navigation and see a genuine registry loading state', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  let releaseStudents!: () => void;
  const studentResponse = new Promise<void>(resolve => { releaseStudents = resolve; });
  await page.route('**/api/v1/**', async route => {
    const url = new URL(route.request().url());
    switch (url.pathname) {
      case '/api/v1/auth/me':
        return route.fulfill({ json: { user: { id: 'teacher', schoolId: 'school', role: 'TEACHER', name: 'Demo Teacher' }, csrfToken: 'mock-token' } });
      case '/api/v1/school':
        return route.fulfill({ json: { name: 'P DAV Public School' } });
      case '/api/v1/school/sessions':
        return route.fulfill({ json: [{ id: 'session', name: '2026–27', current: true }] });
      case '/api/v1/students':
        if (!url.searchParams.has('status')) await studentResponse;
        return route.fulfill({ json: { total: 1, items: [{ id: 'student', admissionNumber: 'DEMO-01', name: 'Sample Student', dateOfBirth: '2015-01-01', status: 'ACTIVE', className: 'VI A' }] } });
      case '/api/v1/school/classes':
        return route.fulfill({ json: { items: [], total: 0 } });
      default:
        return route.fulfill({ status: 404, json: { message: 'Unexpected fixture request' } });
    }
  });
  await page.goto('/dashboard');
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  await page.getByRole('button', { name: 'Open navigation' }).click();
  const menu = page.getByRole('dialog', { name: 'Staff menu' });
  await expect(menu.getByRole('heading', { name: 'Academics' })).toBeVisible();
  await expect(menu.getByRole('link', { name: 'Users & roles' })).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(menu).not.toBeVisible();
  await expect(page.getByRole('button', { name: 'Open navigation' })).toBeFocused();
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await menu.getByRole('link', { name: 'Students', exact: true }).click();
  await expect(page.getByText('Loading student records')).toBeAttached();
  await expect(page.getByText('No students match')).toHaveCount(0);
  releaseStudents();
  await expect(page.getByText('Sample Student')).toBeVisible();
  await expect(page).toHaveTitle(/Student registry/);
  await expect(page.getByRole('contentinfo')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
});
