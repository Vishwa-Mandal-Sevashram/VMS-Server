import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";


const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}))

app.use(express.json({limit: '16kb'}))
app.use(express.urlencoded({extended: true, limit: "16kb"}))
app.use(express.static('public'))
app.use(cookieParser())


//entry route
app.get('/', (req,res) => {
    res.send('hello VMS')
})

//import routers
import updateRouter from './routes/updates.routes.js'
import projectRouter from './routes/projects.routes.js'
import eventRouter from './routes/events.routes.js'
import subscriberRouter from './routes/subscribers.routes.js'
import contactRouter from './routes/contact.routes.js'
import volunteerRouter from './routes/volunteer.routes.js'

//routes declaration
app.use('/api/v1/updates', updateRouter)
app.use('/api/v1/projects', projectRouter)
app.use('/api/v1/events', eventRouter)
app.use('/api/v1/subscribers', subscriberRouter)
app.use('/api/v1/contacts', contactRouter)
app.use('/api/v1/volunteers', volunteerRouter)


export {app}


