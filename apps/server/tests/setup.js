import 'dotenv/config'
import { afterAll, afterEach, beforeAll } from "vitest";
import mongoose from "mongoose";
import { MongoMemoryServer }  from "mongodb-memory-server"

process.env.NODE_ENV = 'test'
process.env.JWT_SECRET = 'secret-de-test'
process.env.JWT_REFRESH_SECRET = 'autre-secret-de-test'
process.env.JWT_EXPIRES_IN = '15m'
process.env.JWT_REFRESH_EXPIRES_IN = '7d'
process.env.JWT_REFRESH_SHORT_EXPIRES_IN = '1d'
process.env.BCRYPT_SALT = '10'

let mongoServer;
const options = process.platform === 'win32'
    ? { binary: { downloadDir: 'C:\\mongodb-binaries' } }
    : undefined

beforeAll(async()=>{
    mongoServer = await MongoMemoryServer.create(options);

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