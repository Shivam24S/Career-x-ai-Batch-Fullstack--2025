import User from "./user.model.js";
import httpError from "../../../middleware/HttpError.js";

const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body;

    const newUser = {
      name,
      email,
      password,
      phone,
    };

    const registeredUser = new User(newUser);

    await registeredUser.save();

    // const registeredUser = await User.create(newUser)

    res
      .status(201)
      .json({ success: true, message: "new user created", registeredUser });
  } catch (error) {
    next(new httpError(error.message, 500));
  }
};



export default { registerUser };
