import {
 Request,
 Response,
 NextFunction
} from "express";

export const validateNote =
<T>(requiredFields: (keyof T)[]) =>
(
 req: Request,
 res: Response,
 next: NextFunction
) => {

 for (const field of requiredFields) {

   if (!req.body[field]) {

      return res.status(400).json({
       message:
       `${String(field)} required`
      });

   }
 }

 next();
};