import jwt from "jsonwebtoken"

function authMiddleware(req, res, next) {
    const token = req.headers["authorization"];

    if(!token) {return res.status(404).json({message: "Token not found"})}

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if(err) {return res.status(401).json({message: "Invalid token"})}

        req.adminId = decoded.id
        next()
    })
}

export default authMiddleware;