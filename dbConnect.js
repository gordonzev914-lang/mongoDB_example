import { config } from "dotenv";
import { MongoClient, Db, ObjectId} from "mongodb";
import { object } from "webidl-conversions";
config()

const client=new MongoClient(process.env.DB_COINCTION)

/**
//  * @type {Db | null}
 */
let db = null;

/**
 * @returns {Promise<Db>}
 */



// async function getconnect(){
// try{
//     if(!db){
//     await client.connect()
    // db=client.db("start_mongo")
// }console.log("DB connected")
// const result=await db.collection("users").insertOne({username:"red_wolf"});
// // const result=await db.collection("users").find({_id: new ObjectId("69538780ba4dc3e20f8bf2c8")}).toArray();
// // const result=await db.collection("users").deleteMany({username:"red_wolf"});
    
// console.log(result)
//     return db
// }
// catch{
//     console.log("not good")
// }
// }

// console.log(getconnect())
// export default db


async function addwolf(obj){
    try{
        if(!db){
            await client.connect()
            db=client.db("start_mongo")
            console.log("db connected")
        }
const result=await db.collection("Wolves").insertOne({WolfColor:obj});
console.log(result)
        return db
    }
    catch{
        console.log("Wrong")
    }
}


async function getAwolf(obj){
    try{
        if(!db){
            await client.connect()
            db=client.db("start_mongo")
            console.log("db connected")
        }
const result=await db.collection("Wolves").findOne({WolfColor:obj});
console.log(result)
        return db
    }
    catch{
        console.log("Wrong")
    }
}
async function getwolfByColor(obj){
    try{
        if(!db){
            await client.connect()
            db=client.db("start_mongo")
            console.log("db connected")
        }
const result=await db.collection("Wolves").find({WolfColor:obj}).toArray();
console.log(result)
        return db
    }
    catch{
        console.log("Wrong")
    }
}


async function replacewolfbyid(id){
    try{
        if(!db){
            await client.connect()
            db=client.db("start_mongo")
            console.log("db connected")
        }
const result=await db.collection("Wolves").deleteOne(id);

        return db
    }
    catch(error){
        console.log("Wrong",error)
    }
}
// console.log(replacewolfbycolor({_id:new ObjectId('69539fab906b30b1a101dabf')},{$set:{WolfColor:"green_wolf",age:5}}))

export default db


async function updateOnebyID(id,obj2){
    try{
        if(!db){
            await client.connect()
            db=client.db("start_mongo")
            console.log("db connected")
        }
const result=await db.collection("Wolves").updateOne(id,obj2);

        return db
    }
    catch(error){
        console.log("Wrong",error)
    }
}