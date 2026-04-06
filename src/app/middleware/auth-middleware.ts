import type {Request, Response, NextFunction} from 'express'
import he from 'zod/v4/locales/he.js'
import { verifyUserToken } from '../auth/utils/token'

export function authenticationMiddleware() {
    return function(req: Request, res: Response, next: NextFunction){
       const header =  req.headers['authorization']
        if(!header) return next()

        if(!header?.startsWith('Bearer')) return res.status(400).json({message: 'authorization header must start with Bearer'})

        const token = header.split(" ")[1]
         
        if (!token) {
            return res.status(400).json({message: 'authorization header must starts with Bearer and followed by token'})
        }

      const user =  verifyUserToken(token)

        // @ts-ignore
      req.user = user
      next()


    }
}

export function restrictToAuthenticatedUser() {
    return function (req: Request, res: Response, next: NextFunction) {
        // @ts-ignore
        if(!req.user) return res.status(401).json({error: "Authentication rerquired"})
        return next()
    }
}