import httpError from "./HttpError.js";

const checkAuth = (req, res, next) => {
  if (!req.user) {
    return next(new httpError("failed to authenticate", 401));
  }

  next();
};

export default checkAuth;
