import ratelimit from "../config/upstash.js";

const rateLimiter = async (req, res, next) => {
    try {
        //dang de don gian nhat neu trong production thi phai block the user ip hoac user id
       const {success} = await ratelimit.limit("my-rate-limit");   //trong moi truong production thi cho nay phai co authen
       
       if (!success) {
        return res.status(429).json({
            message: "Too many requests. Please try again later."
        })
       }
       next();
    } catch (error) {
        console.log("Rate limiter error: ",error);
        next(error);
    }
};


export default rateLimiter;