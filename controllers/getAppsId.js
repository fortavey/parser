import * as cheerio from 'cheerio';
import puppeteer from 'puppeteer';
import { LAUNCH_PUPPETEER_OPTS } from '../configs.js';
import { PAGE_PUPPETEER_OPTS } from '../configs.js';

async function getAppsId(query, lang, geo) {
    const url = `https://play.google.com/store/search?q=${query}&c=apps&hl=${lang}&gl=${geo}`

    try{
        const pageContent = await getPageContent(url)
        const $ = cheerio.load(pageContent)
        let apps = []
        $('.ULeU3b a').each((i, app) => {
            const link = $(app).attr('href')
            apps.push(getAppId(link));
        })
        apps = apps.filter(el => el).filter((el, idx) => idx < 10)
        return apps
        
    }catch(err){
        console.log(err);
        return []
    }
}

function getAppId(str){
    const regex = /id=/;
    if(regex.test(str)){
        return str.split("id=")[1]
    }
}

async function getPageContent(url){
    try{
        const browser = await puppeteer.launch(LAUNCH_PUPPETEER_OPTS)
        const page = await browser.newPage()
        await page.goto(url, PAGE_PUPPETEER_OPTS)
        const content = await page.content()
        browser.close()

        return content
    }catch(err){
        console.log(err);
    }
}

export default getAppsId