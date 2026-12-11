import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { projects } from '../data/projects';
test('project filtering, keyboard-accessible details, and resume fallback', async ({page})=>{
  await page.goto('/');
  await expect(page.getByRole('heading',{level:1})).toContainText('HARSHIT JOSHI');
  await page.getByRole('button',{name:'AI & RAG',exact:true}).click();
  await expect(page.locator('.project-card')).toHaveCount(1);
  await page.getByRole('link',{name:'View details',exact:true}).click();
  await expect(page).toHaveURL(/projects\/securerag-qr/);
  await expect(page.getByRole('heading',{name:'Technical architecture'})).toBeVisible();
  await page.goto('/');
  await expect(page.locator('#resume')).toContainText(/Resume PDF will be available|Download resume/);
  const report = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
  expect(report.violations).toEqual([]);
});
test('theme persists and mobile navigation works', async ({page,isMobile})=>{
  await page.goto('/');
  await page.getByRole('button',{name:'Toggle light or dark theme'}).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.reload();await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  if(isMobile){
    await page.getByRole('button',{name:'Open navigation'}).click();
    await expect(page.getByRole('navigation',{name:'Main navigation'})).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('button',{name:'Open navigation'})).toBeFocused();
    await page.getByRole('button',{name:'Open navigation'}).click();
    await page.getByRole('navigation').getByRole('link',{name:'Research'}).click();
    await expect(page).toHaveURL(/#research/);
    await expect(page.getByRole('navigation',{name:'Main navigation'})).toBeHidden();
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
  const report=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();expect(report.violations).toEqual([]);
});
test('every case study, metadata route, and unknown URL resolves correctly', async ({request})=>{
  for(const p of projects){ const response=await request.get(`/projects/${p.slug}`);expect(response.status()).toBe(200);expect(await response.text()).toContain(p.name); }
  expect((await request.get('/robots.txt')).status()).toBe(200);
  expect((await request.get('/sitemap.xml')).status()).toBe(200);
  expect((await request.get('/does-not-exist')).status()).toBe(404);
});
test('reduced motion and real outbound links',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
  expect(await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
  for(const link of await page.locator('a[target="_blank"]').all()){await expect(link).toHaveAttribute('rel',/noopener/);await expect(link).toHaveAttribute('rel',/noreferrer/);}
  await expect(page.locator('#contact a[href="mailto:harshitjoshi1706@gmail.com"]').first()).toBeAttached();
});


test('portraits, responsive composition, and browser health', async ({ page, request }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  for (const width of [320, 375, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.locator('.hero-portrait')).toBeVisible();
    expect(await page.locator('.hero-portrait').evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if (width === 1440 || width === 375) {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.screenshot({ path: `test-results/redesign-${test.info().project.name}-${width}.png` });
      if (width === 1440) {
        for (const image of await page.locator('main img').all()) {
          await image.scrollIntoViewIfNeeded();
          await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
        }
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
        await page.screenshot({ path: `test-results/redesign-${test.info().project.name}-full.png`, fullPage: true });
      }
    }
    const title = await page.locator('#hero-title').boundingBox();
    expect(title!.width).toBeLessThanOrEqual(width);
  }
  for (const asset of ['/images/hero-portrait.png', '/images/professional-portrait.png']) {
    expect((await request.get(asset)).status()).toBe(200);
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  expect(await page.locator('.hero-portrait').evaluate(el => getComputedStyle(el.parentElement!).animationName)).toBe('none');
  expect(errors).toEqual([]);
});

test('optimized portraits and copy-email interaction', async ({ page, context, request }) => {
  for (const asset of ['hero-portrait.png', 'professional-portrait.png']) {
    const response = await request.get(`/_next/image?url=%2Fimages%2F${asset}&w=640&q=75`, { headers: { Accept: 'image/webp' } });
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toMatch(/^image\//);
  }
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  await page.getByRole('button', { name: 'Copy email', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Email copied', exact: true })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('harshitjoshi1706@gmail.com');
});

test('essential content and case-study links render without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('HARSHIT JOSHI');
  await expect(page.locator('.project-card')).toHaveCount(6);
  await expect(page.locator('.hero-portrait')).toBeVisible();
  await page.getByRole('link', { name: 'View RAG Chunking Robustness case study', exact: true }).click();
  await expect(page).toHaveURL(/projects\/rag-robustness/);
  await context.close();
});
