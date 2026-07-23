module.exports = (...roles) => {

    return (req, res, next) => {

        if (!roles.includes(req.user.RoleId)) {

            return res.status(403).json({
                success: false,
                message: "Forbidden"
            });

        }

        next();

    };

};