import { Request, Response } from "express";
import SessionData from "../../types/SessionData";

import axios from "axios";
import { main } from "../../../config";

export default async (req: Request & SessionData, res: Response) => {
    const code = req.query.code as string;

    try {
        const params = new URLSearchParams();

        params.append("client_id", process.env.clientId);
        params.append("client_secret", process.env.clientSecret);
        params.append("grant_type", "authorization_code");
        params.append("code", code);
        params.append("redirect_uri", `https://${main.domain}/api/callback`);

        const response = await axios.post("https://discord.com/api/oauth2/token", params);
        const { access_token, token_type } = response.data;

        const userDataResponse: any = await axios.get("https://discord.com/api/users/@me", {
            headers: {
                authorization: `${token_type} ${access_token}`
            }
        })

        req.session.token = `${token_type} ${access_token}`;
        req.session.user = userDataResponse.data;

        res.redirect("/");
    } catch(err) {
        res.render("auth/error");
    }
}
