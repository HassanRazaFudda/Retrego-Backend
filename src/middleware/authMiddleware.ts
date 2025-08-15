import JwtUtils from "../utils/jwtUtils";
import { Response, NextFunction } from "express";
import { BadRequestResponse } from "../utils/ApiResponse";

export default (req: any, res: Response, next: NextFunction): void => {
  try {
    const token = req.headers["authorization"];
    if (!token) {
      new BadRequestResponse("Access token required").send(res);
      return;
    }

    const accessToken = token.split(" ")[1];
    if (!accessToken) {
      new BadRequestResponse("Access token required").send(res);
      return;
    }

    const decoded = JwtUtils.decodeToken(accessToken);
    if (!decoded) {
      new BadRequestResponse("Invalid access token").send(res);
      return;
    }

    req.user = decoded;
    next();
  } catch (error: Error | any) {
    new BadRequestResponse(error?.message || "Something went wrong").send(res);
  }
}