import express from 'express'
import siteRouter from './routes/routes.js'
import bodyParser from 'body-parser'

const PORT = process.env.PORT || 1717

const app = express()
app.use(express.json())
app.use(bodyParser.json())
app.use('/api', siteRouter)

app.listen(PORT, () => {
    console.log(`Server run on port ${PORT}...`)
})
