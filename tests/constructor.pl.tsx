import { expect, test, type Page } from '@playwright/test';

const bunId = '643d69a5c3f7b9001cfa093c';
const bunName = 'Краторная булка N-200i';
const mainId = '643d69a5c3f7b9001cfa093e';
const mainName = 'Филе Люминесцентного тетраодонтимформа';

const constructor = (page: Page) =>
  page
    .locator('section')
    .filter({ has: page.getByRole('button', { name: 'Оформить заказ' }) });
    
const ingredientCard = (page: Page, name: string) =>
  page
    .getByRole('listitem')
    .filter({ hasText: name })
    .filter({ has: page.getByRole('button', { name: 'Добавить' }) });

test.describe('Страница конструктора бургера', () => {
  test.beforeEach(async ({ page, context }) => {
    await page.routeFromHAR('tests/hars/ingredients.har', {
      url: '**/api/ingredients',
    });
    await page.routeFromHAR('tests/hars/user.har', { url: '**/api/auth/user' });
    await page.routeFromHAR('tests/hars/order.har', { url: '**/api/orders' });

    await context.addCookies([
      {
        name: 'accessToken',
        value: 'Bearer fake-access-token',
        domain: 'localhost',
        path: '/',
      },
    ]);

    await page.addInitScript(() => {
      window.localStorage.setItem('refreshToken', 'fake-refresh-token');
    });

    await page.goto('/');
    await expect(page.getByText(bunName)).toBeVisible();
  });

  test('Добавляет булку из списка ингредиентов в конструктор', async ({ page }) => {
    await ingredientCard(page, bunName).getByRole('button', { name: 'Добавить' }).click();

    const burgerConstructor = constructor(page);

    await expect(
      burgerConstructor.getByText(`${bunName} (верх)`)
    ).toBeVisible();
    await expect(
      burgerConstructor.getByText(`${bunName} (низ)`)
    ).toBeVisible();
  });

  test('Добавляет начинку из списка ингредиентов в конструктор', async ({ page }) => {
    await ingredientCard(page, mainName)
      .getByRole('button', { name: 'Добавить' })
      .click();

    await expect(constructor(page).getByText(mainName)).toBeVisible();
  });

  test('Открывает модальное окно с описанием выбранного ингредиента', async ({
    page,
  }) => {
    await page.locator(`a[href="/ingredients/${bunId}"]`).click();

    const modal = page.locator('#modals');

    await expect(modal.getByText('Детали ингредиента')).toBeVisible();
    await expect(modal.getByText(bunName)).toBeVisible();
  });

  test('Закрывает модальное окно ингредиента по клику на крестик', async ({ page }) => {
    await page.locator(`a[href="/ingredients/${bunId}"]`).click();

    const modal = page.locator('#modals');

    await expect(modal.getByText('Детали ингредиента')).toBeVisible();
    await modal.getByRole('button', { name: 'Закрыть' }).click();
    await expect(modal.getByText('Детали ингредиента')).not.toBeVisible();
  });

  test('Показывает в модальном окне данные именно выбранного ингредиента', async ({
    page,
  }) => {
    await page.locator(`a[href="/ingredients/${mainId}"]`).click();

    const modal = page.locator('#modals');

    await expect(modal.getByText('Детали ингредиента')).toBeVisible();
    await expect(modal.getByText(mainName)).toBeVisible();
    await expect(modal.getByText('643', { exact: true })).toBeVisible();
  });

  test('Закрывает модальное окно ингредиента по клику на оверлей', async ({
    page,
  }) => {
    await page.locator(`a[href="/ingredients/${bunId}"]`).click();

    const modal = page.locator('#modals');
    const overlay = modal.locator('div[class*="overlay"]').last();

    await expect(modal.getByText('Детали ингредиента')).toBeVisible();
    await overlay.click({ position: { x: 5, y: 5 } });
    await expect(modal.getByText('Детали ингредиента')).not.toBeVisible();
  });

  test('Создаёт заказ, показывает его номер и очищает конструктор', async ({
    page,
  }) => {
    await page.reload();
    await expect(page.getByText(bunName)).toBeVisible();

    await ingredientCard(page, bunName)
      .getByRole('button', { name: 'Добавить' })
      .click();
    await ingredientCard(page, mainName)
      .getByRole('button', { name: 'Добавить' })
      .click();

    const burgerConstructor = constructor(page);

    await expect(
      burgerConstructor.getByText(`${bunName} (верх)`)
    ).toBeVisible();
    await expect(burgerConstructor.getByText(mainName)).toBeVisible();

    await burgerConstructor
      .getByRole('button', { name: 'Оформить заказ' })
      .click();

    const orderModal = page.locator('#modals');

    await expect(orderModal.getByText('12345', { exact: true })).toBeVisible();

    await expect(
      burgerConstructor.getByText('Выберите булки').first()
    ).toBeVisible();
    
    await expect(
      burgerConstructor.getByText('Выберите начинку')
    ).toBeVisible();

    await orderModal.getByRole('button', { name: 'Закрыть' }).click();
    await expect(orderModal.getByText('12345', { exact: true })).not.toBeVisible();
  });
});