import User from "./user.model.js";
import HttpError from "../../../middleware/HttpError.js";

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



const getById = async (req,res,next)=>{

  try {
    const {id} = req.params;
    const getUser = await User.findById(id)

    if(!getUser){
      return next (new HttpError("Can't find User with This ID",404))
    }

    res.status(200).json({success:true , message : "user find successful with this ID ",getUser})
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
}

const updateUser = async function (req,res,next) {
  try {

    const {id} = req.params;
    const userUpdate = await User.findById(id)

    if(!userUpdate){
      return next (new HttpError("Can't find user with this id",404))
    }

    const update = Object.keys(req.body);

    const allowedFields = ["name","password"]

    const isValidUpdate =(update.every);
, 




    
  } catch (error) {
    
  }
  
}
export default { registerUser , getById};
