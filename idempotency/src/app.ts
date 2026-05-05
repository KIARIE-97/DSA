import express, { Request, Response } from "express";

type User = {
    id:number
    name: string
    age: number
    key: string
}

const Accounts = new Map<string, User> ();

let id: number = 0
const app = express()
const port = 3000
app.use(express.json())

app.get("/" , (req, res) => {
    res.send("wooo whoooo")
})

function register(user: Omit<User, "id" | "key">, key:string) {
    if(Accounts.has(key)) {
        return Accounts.get(key)
    }

    id++;
    const newUser: User = {
        id: id,
        name: user.name,
        age: user.age,
        key: key as any,
    };
    Accounts.set(key,newUser);
    console.log(Accounts)
    return newUser;
}

//controller -> service -> entity 
app.post("/register", (req: Request, res: Response) => {
    const userData = req.body;
    
    const key = req.header("idempotency-key");

    if(!key) {
        return res.status(400).json({
            message: "idempotency key is required"
        })
    }

    const createdUser = register(userData, key);
    

 res.status(201).json({
    message: "user added",
    data: createdUser
 });
 
})


app.listen(port, () => {
    console.log("app listening on port", port)
})