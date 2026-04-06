import { Request, Response } from "express";
import { signUpPayloadModel, signInPayloadModel } from "./model";
import { usersTable } from "../../db/schema";
import { db } from "../../db";
import { eq } from "drizzle-orm";
import { createHmac, randomBytes } from "node:crypto";
import { createUserToken } from "./utils/token";
import type { userTokenPayload } from "./utils/token";
import { email } from "zod";

class AuthenticationController {
  public async handlesignUp(req: Request, res: Response) {
    const validationResult = await signUpPayloadModel.safeParseAsync(req.body);

    if (validationResult.error) {
      return res.status(400).json({
        message: "body validation failed",
        error: validationResult.error.issues,
      });
    }

    const { firstName, lastName, email, password } = validationResult.data;

    const userEmailResult = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email));

    if (userEmailResult.length > 0)
      return res.status(400).json({
        error: "duplicate entry",
        message: `user with email ${email} already exists`,
      });

    const salt = randomBytes(32).toString("hex");
    const hash = createHmac("sha256", salt).update(password).digest("hex");

    const [result] = await db
      .insert(usersTable)
      .values({
        firstName,
        lastName,
        email,
        password: hash,
        salt,
      })
      .returning({ id: usersTable.id });

    return res.json({
      message: "user has been created successfully",
      data: { id: result?.id },
    });
  }

  public async handlesignIn(req: Request, res: Response) {
    const validationResult = await signInPayloadModel.safeParseAsync(req.body);

    if (validationResult.error)
      return res.status(400).json({
        message: "body validation failed",
        error: validationResult.error.issues,
      });

    const { email, password } = validationResult.data;

    const [user] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email));

    if (!user)
      return res
        .status(404)
        .json({ message: `user with the emailId ${email} does not exists ` });

    const salt = user.salt!;
    const hash = createHmac("sha256", salt).update(password).digest("hex");

    if (user.password !== hash)
      return res.status(400).json("user email or password is incorrect");

    // token banao
    const token = createUserToken({ id: user.id });
    return res.json({
      message: "signin has been done successffully ",
      data: { token },
    });
  }

  public async handleMe(req: Request, res: Response) {
    // @ts-ignore
    const { id } = req.user! as userTokenPayload;

    const [userResult] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, id));

    return res.json({
      firstName: userResult?.firstName,
      lastName: userResult?.lastName,
      email: userResult?.email,
    });
  }
} 

export default AuthenticationController;
