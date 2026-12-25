import {test,expect} from '@playwright/test';

const open = (page,path) => page.goto('/projects/' + path + '/');
const button = (page,name) => page.getByRole('button',{name,exact:true});
const status = page => page.locator('#status');

test('Category, search, empty state and theme', async ({page}) => {
  await page.goto('/');
  await page.getByLabel('Category').selectOption('games');
  await expect(page.locator('article:visible')).toHaveCount(6);
  await page.getByRole('searchbox').fill('quiz');
  await expect(page.locator('article:visible')).toHaveCount(1);
  await button(page,'Light mode').click();
  await page.reload();
  await expect(button(page,'Dark mode')).toBeVisible();
  await page.getByRole('searchbox').fill('missing');
  await expect(page.getByRole('status')).toContainText('No results');
});

for (const width of [360, 1280]) {
  test('Gallery and all twenty projects fit ' + width, async ({page}) => {
    await page.setViewportSize({width,height:800});
    await page.goto('/');
    const paths = await page.locator('.go').evaluateAll(links => links.map(link => link.href));
    expect(paths).toHaveLength(20);
    for (const path of ['/',...paths]) {
      await page.goto(path);
      if (path !== '/') await expect(page.locator('#lab button').first()).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
  });
}

test('Win, lock board and restart', async ({page}) => {
  await open(page,'games/three-in-a-row');
  for (const n of [1,4,2,5,3]) await button(page,'Square ' + n).click();
  await expect(status(page)).toHaveText('X wins');
  await expect(page.locator('.win')).toHaveCount(3);
  await expect(button(page,'Square 9')).toBeDisabled();
  await button(page,'Restart').click();
  await expect(button(page,'Square 1')).toBeEnabled();
});

test('Decimal arithmetic and zero division', async ({page}) => {
  await open(page,'calculators/calculator');
  await page.getByLabel('First').fill('0.1');
  await page.getByLabel('Second').fill('0.2');
  await button(page,'Calculate').click();
  await expect(status(page)).toHaveText('0.3');
  await page.getByLabel('Operation').selectOption('÷');
  await page.getByLabel('Second').fill('0');
  await button(page,'Calculate').click();
  await expect(status(page)).toContainText('zero');
});

test('Lap and reset', async ({page}) => {
  await open(page,'utilities/stopwatch');
  await button(page,'Start').click();
  await expect(page.locator('output')).not.toHaveText('00:00.00');
  await button(page,'Lap').click();
  await expect(page.locator('li')).toHaveCount(1);
  await button(page,'Pause').click();
  await button(page,'Reset').click();
  await expect(page.locator('output')).toHaveText('00:00.00');
  await expect(page.locator('li')).toHaveCount(0);
});

test('Paper beats rock', async ({page}) => {
  await page.addInitScript(() => { Math.random = () => 0; });
  await open(page,'games/hand-duel');
  await button(page,'Paper').click();
  await expect(status(page)).toContainText('You win');
  await button(page,'Reset score').click();
  await expect(page.locator('#lab p')).toContainText('Wins 0');
});

test('Freezing point and absolute zero', async ({page}) => {
  await open(page,'calculators/temperature');
  await page.locator('input').fill('0');
  await button(page,'Convert').click();
  await expect(status(page)).toHaveText('32 °F');
  await page.locator('input').fill('-274');
  await button(page,'Convert').click();
  await expect(status(page)).toContainText('absolute zero');
});

test('Task persistence and deletion', async ({page}) => {
  await open(page,'utilities/tasks');
  await page.getByLabel('Task',{exact:true}).fill('Read');
  await button(page,'Add task').click();
  await page.getByRole('checkbox').check();
  await page.reload();
  await expect(page.getByRole('checkbox')).toBeChecked();
  await button(page,'Remove').click();
  await expect(page.locator('li')).toHaveCount(0);
});

test('Quiz scoring and replay', async ({page}) => {
  await open(page,'games/quiz');
  for (const answer of ['object','"23"','true','[2,3]','false']) {
    await button(page,answer).click();
    if (answer !== 'false') await button(page,'Next').click();
  }
  await expect(page.locator('#lab small')).toContainText('5 / 5');
  await button(page,'Play again').click();
  await expect(page.locator('#lab small')).toContainText('Question 1');
});

test('Leap day age and invalid order', async ({page}) => {
  await open(page,'calculators/age');
  await page.getByLabel('Birth date').fill('2000-02-29');
  for (const [day, result] of [['2025-02-28','24 years'],['2025-03-01','25 years'],['1999-01-01','Birth date must come first']]) {
    await page.getByLabel('As of').fill(day);
    await button(page,'Find age').click();
    await expect(status(page)).toHaveText(result);
  }
});

test('New calculator cases', async ({page}) => {
  for (const [id,label,result] of [['split','Split','33.34'],['currency','Convert','800.00'],['distance','Convert','0.6214']]) {
    await open(page,'calculators/'+id);
    await button(page,label).click();
    await expect(status(page)).toContainText(result);
  }
});

test('Preview dialog', async ({page}) => {
  await page.goto('/');
  await page.getByRole('button',{name:'Preview'}).first().click();
  await expect(page.frameLocator('iframe').locator('.board')).toBeVisible();
  await button(page,'Close preview').click();
  await expect(page.locator('dialog')).not.toBeVisible();
});
