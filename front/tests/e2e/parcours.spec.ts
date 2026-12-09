import { test, expect } from '@playwright/test';

test('Parcours 1 : Connexion et affichage du dashboard', async ({ page }) => {
  await page.goto('http://localhost:5173/connexion');
  await page.fill('input[type="email"]', 'akouvi@example.com');
  await page.fill('input[type="password"]', 'password123');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL('http://localhost:5173/'); // Redirection après login
});

test('Parcours 2 : Détection des coordonnées dans le chat', async ({ page }) => {
  await page.goto('http://localhost:5173/connexion');
  await page.fill('input[type="email"]', 'akouvi@example.com');
  await page.fill('input[type="password"]', 'password123');
  await page.click('button[type="submit"]');
  // Naviguer vers le chat (à adapter selon ton routage)
  await page.goto('http://localhost:5173/missions/1/chat');
  await page.fill('input[aria-label="Message"]', 'Appelle-moi au 90 12 34 56');
  await page.click('button[type="submit"]');
  // Vérifier que le message est masqué
  await expect(page.locator('text=[NUMÉRO MASQUÉ]')).toBeVisible();
});