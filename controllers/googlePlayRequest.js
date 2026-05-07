import http from 'http'
import getAppsId from './getAppsId.js'

async function googlePlayRequest(req, res) {
    const query = req.body[0]
    const lang = req.body[1]
    const geo = req.body[2]

    console.log(`Пришли данные - ${query} : ${lang} : ${geo}`)

    const apps = await getAppsId(query, lang, geo)
    
    res.json(apps)
}

export default googlePlayRequest