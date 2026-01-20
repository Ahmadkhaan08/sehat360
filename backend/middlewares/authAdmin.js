import jwt from "jsonwebtoken";


// admin authentication middleware
export const authAdmin = async (req, res, next) => {
  try {
    const { atoken } = req.headers;
    if (!atoken) {
      res.json({ success: false, message: "Not Authorized Login Again" });
    }
    const decode_token = jwt.verify(atoken, process.env.JWT_SECRET);
    if (!decode_token === process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD) {
      res.json({ success: false, message: "Not Authorized Login Again" });
    }
    next()
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};
