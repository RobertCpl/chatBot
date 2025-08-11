import { PuppeteerWebBaseLoader } from "@langchain/community/document_loaders/web/puppeteer";

export async function scrapePage(url: string) {
  const loader = new PuppeteerWebBaseLoader(url, {
    launchOptions: {
      headless: true,
    },
    gotoOptions: {
      waitUntil: "domcontentloaded",
    },
    evaluate: async (page, browser) => {
      const results = await page.evaluate(() => document.body.innerHTML);
      await browser.close();
      return results;
    },
  });
  //   console.log((await loader.scrape())?.replace(/<[^>]*>?/gm, ""));
  return (await loader.scrape())?.replace(/<[^>]*>?/gm, "");
}
