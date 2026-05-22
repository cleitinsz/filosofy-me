import { test, expect } from '@playwright/test';

test('home carrega e tem o input de palpite', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Ideia do dia')).toBeVisible();
  await expect(page.getByPlaceholder(/conceito/i)).toBeVisible();
});

test('arquivo renderiza', async ({ page }) => {
  await page.goto('/arquivo');
  await expect(page.getByRole('heading', { name: 'Arquivo' })).toBeVisible();
});

test('página de ideia renderiza', async ({ page }) => {
  await page.goto('/ideia/eterno-retorno');
  await expect(page.getByRole('heading', { name: 'Eterno Retorno' })).toBeVisible();
});

test('navegação entre Conceito e Filósofo', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Filósofo' }).first().click();
  await expect(page).toHaveURL(/\/filosofo$/);
  await expect(page.getByText('Filósofo do dia')).toBeVisible();
});
