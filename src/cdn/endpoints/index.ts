import { Request, Response } from "express";
import SessionData from "../types/SessionData";

import axios from "axios";
import getUploads from "../../util/getUploads";

export default async (req: Request & SessionData, res: Response) => {
    if(!req.session.token) return res.status(401).render("login");

    try {
        const userDataResponse: any = await axios.get("https://discord.com/api/users/@me", {
            headers: {
                authorization: req.session.token
            }
        })

        req.session.user = userDataResponse.data;
    } catch(err) {
        return res.render("auth/error");
    }

    const user: any = req.session.user;
    const uploads = getUploads(user.id);

    res.render("dashboard", { user, uploads: uploads.html });
}
