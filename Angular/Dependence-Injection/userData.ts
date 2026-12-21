
export class UserData {
    private data = [
        { name: "ravi", email: "ravi@gmail.com" },
        { name: "sai", email: "sai@gmail.com" },
        { name: "abc", email: "abc@gmail.com" },
    ]
    getUserData() {
        return this.data;
    }
}