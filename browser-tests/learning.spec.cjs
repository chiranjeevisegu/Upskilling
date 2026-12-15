const {test,expect}=require('@playwright/test');
const AxeBuilder=require('@axe-core/playwright').default;
test('guest routes, mobile fit, and semantic accessibility',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const route of ['roadmap','glossary','settings','admin','challenges']){
  await page.goto('/#/'+route);await expect(page.locator('#page h1')).toBeVisible();
  // Explicit semantic subset; color contrast and full WCAG conformance require separate review.
  const scan=await new AxeBuilder({page}).withRules(['button-name','link-name','label','select-name','aria-valid-attr','aria-valid-attr-value','aria-required-attr','html-has-lang','document-title']).analyze();
  expect(scan.violations,route+' semantic accessibility').toEqual([]);
  await page.setViewportSize({width:390,height:844});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),route+' mobile overflow').toBe(true);
  await page.setViewportSize({width:1280,height:900});
 }
 expect(errors).toEqual([]);
});
test('reading preferences persist and glossary filters',async({page})=>{
 await page.goto('/#/settings');await page.getByRole('combobox',{name:'Appearance',exact:true}).selectOption('dark');await page.getByRole('button',{name:'Save reading preferences'}).click();await page.reload();await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
 await page.locator('[data-tool-view="glossary"]').click();await page.locator('#glossary-search').fill('amortized cost');await expect(page.locator('.glossary-entry:visible')).toHaveCount(1);
});
test('offline lesson shell survives network loss',async({page,context})=>{
 await page.goto('/#/settings');await page.getByRole('button',{name:'Save lessons offline',exact:true}).click();await expect(page.locator('#offline-status')).toContainText('Offline lessons saved',{timeout:30000});
 await page.reload();await context.setOffline(true);await page.reload();await expect(page.locator('#page h1')).toContainText('Reading');await page.locator('[data-tool-view="roadmap"]').click();await expect(page.locator('#page h1')).toHaveText('Your roadmap');await context.setOffline(false);
});
