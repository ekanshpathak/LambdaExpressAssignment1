import { Request, Response } from "express";

export const userGetHandler = (req: Request, res: Response) => {
    res.status(200);
    res.json({
        "message": "User route works!"
    });
};

export const userPostHandler = (req: Request, res: Response) => {
    res.status(200);
    res.json({
        "message": "User route works!"
    });
};