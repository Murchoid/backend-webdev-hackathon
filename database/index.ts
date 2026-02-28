import type { Citizen } from "../models/index"

class Database {
    private store: any[]
    private id

    constructor() {
        this.store = []
        this.id = 0
    }

    add(data: Citizen): boolean {
        let exist = this.store.filter(u => u.name == data.name)

        if (exist) {
            return false
        }
        let newCitizen = {
            id: this.id++,
            ...data,
        }

        this.store.push(newCitizen)
        return true
    }

    readOne(id: number): Citizen | null {
        let exist = this.store.find(u => u.id == id)

        if (!exist) {
            return null
        }

        return exist
    }

    readMany(): Citizen[] | null {
        let exist = this.store.length

        if (exist == 0) {
            return null
        }

        return this.store
    }


    udpate(id: number, data:Citizen): boolean {
        let exist = this.store.find(u => u.id == id);

        if(!exist) {
            return false
        }
        let temp = this.store.filter(u => u.id != id); //contains data without previous exist

        let updatedUser = {
            ...data
        }
        
        temp.push(updatedUser)
        this.store = temp

        return true;
       }

    Delete(id: number): boolean {
        let exist = this.store.find(u => u.id == id)

        if (!exist) {
            return false
        }
     let updatedCitizens = this.store.filter(u => u.id !== id)
     this.store = updatedCitizens;

     return true;
        
    }   
}
let database = new Database()
export { database} 