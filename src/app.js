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


//routes declaration
app.use('/api/v1/updates', updateRouter)
app.use('/api/v1/projects', projectRouter)
app.use('/api/v1/events', eventRouter)



export {app}


