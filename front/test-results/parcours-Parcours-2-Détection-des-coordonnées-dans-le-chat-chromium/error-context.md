# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: parcours.spec.ts >> Parcours 2 : Détection des coordonnées dans le chat
- Location: tests\e2e\parcours.spec.ts:11:1

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
Call log:
  - navigating to "http://localhost:5173/connexion", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('Parcours 1 : Connexion et affichage du dashboard', async ({ page }) => {
  4  |   await page.goto('http://localhost:5173/connexion');
  5  |   await page.fill('input[type="email"]', 'akouvi@example.com');
  6  |   await page.fill('input[type="password"]', 'password123');
  7  |   await page.click('button[type="submit"]', { force: true }); // Force le clic
  8  |   await expect(page).toHaveURL('http://localhost:5173/');
  9  | });
  10 | 
  11 | test('Parcours 2 : Détection des coordonnées dans le chat', async ({ page }) => {
> 12 |   await page.goto('http://localhost:5173/connexion');
     |              ^ Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
  13 |   await page.fill('input[type="email"]', 'akouvi@example.com');
  14 |   await page.fill('input[type="password"]', 'password123');
  15 |   await page.click('button[type="submit"]', { force: true }); // Force le clic
  16 |   await page.goto('http://localhost:5173/missions/1/chat');
  17 |   await page.fill('input[aria-label="Message"]', 'Appelle-moi au 90 12 34 56');
  18 |   await page.click('button[type="submit"]', { force: true }); // Force le clic
  19 |   await expect(page.locator('text=[NUMÉRO MASQUÉ]')).toBeVisible();
  20 | });
```