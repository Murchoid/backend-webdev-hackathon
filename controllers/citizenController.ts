import { database } from "../database/index"
import type { Citizen } from "../models/index";

export class citizenController {

    constructor() { }
    
    getUsers() :Citizen[] | null{
        let users = database.readMany();
        if(!users) {
            return null
        }
        return users
    }
    saveUser(data: Citizen) :boolean {
let user = database.add(data)
return true
    }
       getOne(id:number) :Citizen | null{
        let user = database.readOne(id);
        if(!user) {
            return null
        }
        return user
    }
       delete(id:number) :boolean{
        let user = database.Delete(id);
        if(!user) {
            return false
        }
        return true
    }
    
}