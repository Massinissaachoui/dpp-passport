import 'dotenv/config'
import { afterAll, afterEach, beforeAll } from "vitest";
import mongoose from "mongoose";
import { MongoMemoryServer }  from "mongodb-memory-server"


let mongoServer;

beforeAll(async()=>{
    mongoServer = await MongoMemoryServer.create({
        binary: { downloadDir: 'C:\\mongodb-binaries' },
    });

    const uri = mongoServer.getUri();

    await mongoose.connect(uri)


})

afterEach(async()=>{
    await Promise.all(
        Object.values(mongoose.connection.collections).map(c => c.deleteMany({}))
    )
})

afterAll(async ()=>{
    await mongoose.disconnect();
    await mongoServer.stop();
})