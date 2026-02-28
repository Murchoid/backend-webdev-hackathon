import * as express from "express"
import { citizenController } from "../controllers/citizenController";
import type { Citizen } from "../models/index";

const router = express.Router()
const controller = new citizenController()

router.post('/citizens', (req, res) => {
    const body: unknown = req.body;

    let user: Citizen = {
        name: (body as Citizen).name,
        age: (body as Citizen).age,
        district: (body as Citizen).district
    }
    controller.saveUser(user);

})

export {router}