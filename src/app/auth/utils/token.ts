import JWT from "jsonwebtoken"
import { env } from 'node:process';

 export interface userTokenPayload {
    id: string
 }

 export function createUserToken(payload: userTokenPayload) {
     const token = JWT.sign(payload, process.env.JWT_SECRET!) 
     return token;
 }

 export function verifyUserToken(token: string){
  try {
     const payload =  JWT.verify(token, process.env.JWT_SECRET!) as userTokenPayload 
     return payload
  } catch (error) {
    return null;
  }
 }