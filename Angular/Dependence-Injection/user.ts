import { UserData } from "./userData";

export class Users {
    constructor(private allUsers: UserData) { }
    displayUser() {
        console.log(this.allUsers.getUserData())
    }
}


new Users(new UserData()).displayUser()