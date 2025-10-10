import jwt from "jsonwebtoken";

const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },                    // payload
    process.env.JWT_SECRET || "mysecretkey", // secret key (use env in production)
    { expiresIn: "30d" }               // token expiry
  );
};

export default generateToken;
