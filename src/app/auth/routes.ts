import express from "express";
import type { Router } from "express";
import AuthenticationController from "./controller";

const authenticationController = new AuthenticationController()

export const authRouter: Router = express.Router();


authRouter.post('/sign-up', authenticationController.handlesignUp.bind(authenticationController));
authRouter.post('/sign-in', authenticationController.handlesignIn.bind(authenticationController));
 