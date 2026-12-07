import jwt from "jsonwebtoken";

const socketAuth = (socket, next) => {
    try {
        // Get cookies from the connection request
        const cookieHeader = socket.handshake.headers.cookie;

        if (!cookieHeader) {
            return next(new Error("Authentication Required"));
        }

        // Find the token cookie
        const token = cookieHeader
            .split(";")
            .find((item) => item.trim().startsWith("token="))
            ?.split("=")[1];

        // Check token
        if (!token) {
            return next(new Error("Authentication Required"));
        }

        const decoded = jwt.verify(
            decodeURIComponent(token),
            process.env.JWT_SECRET
        );

        socket.user = decoded;
        next();

    } catch (error) {
        next(new Error("Invalid or expired token"));
    }
};

export default socketAuth;