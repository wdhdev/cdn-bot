import { Request, Response } from "express";

export default async (req: Request, res: Response) => {
    res.redirect(process.env.oauth_url);
}
