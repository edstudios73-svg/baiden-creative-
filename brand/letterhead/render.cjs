// Renders the header and footer artwork at 300 dpi: node render.cjs
const { chromium } = require(require("child_process").execSync("npm root -g").toString().trim() + "/playwright");
(async () => {
  const dir = __dirname;
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 794, height: 400 }, deviceScaleFactor: 3.125 });
  await pg.goto("file://" + dir + "/art.html");
  await pg.evaluate(() => document.fonts.ready);
  await pg.waitForTimeout(300);
  for (const id of ["head", "foot"]) await (await pg.$("#" + id)).screenshot({ path: `${dir}/${id}.png` });
  await b.close();
})();
