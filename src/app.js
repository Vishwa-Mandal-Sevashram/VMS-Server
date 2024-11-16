import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from 'path'


const app = express();

// const isProduction =  process.env.NODE_ENV === 'production'

// const clientURL = isProduction ?  'https://deepskyblue-chicken-154577.hostingersite.com' : 'http://localhost:5173'

const allowedOrigins = ['https://vmsshirpur.org', 'https://www.vmsshirpur.org', "http:localhost:5173"];

const corsOptions = {
  // origin: (origin, callback) => {
  //   if (allowedOrigins.includes(origin) || !origin) {
  //     callback(null, true);
  //   } else {
  //     callback(new Error('Not allowed by CORS'));
  //   }
  // },
  origin: "http://localhost:5173",
  credentials: true,
};
 
app.use(cors(corsOptions))

app.use(express.json({limit: '16kb'}))
app.use(express.urlencoded({extended: true, limit: "16kb"}))
app.use(express.static('public'))
app.use(cookieParser())


//entry route
app.get("/", (req, res) => {
    res.send("Welcome to SVMS API!")
})


//import routers
import updateRouter from './routes/updates.routes.js'
import projectRouter from './routes/projects.routes.js'
import eventRouter from './routes/events.routes.js'
import subscriberRouter from './routes/subscribers.routes.js'
import contactRouter from './routes/contact.routes.js'
import volunteerRouter from './routes/volunteer.routes.js'
import userRouter from './routes/user.routes.js'

//routes declaration
app.use('/api/v1/updates', updateRouter)
app.use('/api/v1/projects', projectRouter)
app.use('/api/v1/events', eventRouter)
app.use('/api/v1/subscribers', subscriberRouter)
app.use('/api/v1/contacts', contactRouter)
app.use('/api/v1/volunteers', volunteerRouter)
app.use('/api/v1/users', userRouter)




export {app}


