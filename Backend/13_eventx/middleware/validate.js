import HttpError from "./HttpError.js";

const validate = (schema) =>
  async function (req, res, next) {
    try {
      const result = schema.safeParse(req.body);

      if (!result.success) {
        return next(new HttpError(result.error.issues[0].message, 400));
      }

      req.body = result.data;

      next();
    } catch (error) {
      throw new Error(error);
    }
  };

export default validate;
