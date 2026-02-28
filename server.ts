import * as express from "express"
import * as userRoutes from "./routers/userRouters"

const app = express()

app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.get('/', (req, res) => {
    res.json({"message": "hellow world"});
})

app.use('/citizens', userRoutes.router)

app.listen(3000, ()=> {
    console.log("App listening in port 3000")
})