const jwt = require("jsonwebtoken");
const UserModel = require("../models/UserModel");
const ApiResponse = require("../utils/ApiResponse");

class AuthController {

    static async login(req, res, next) {

        try {

            const { Username, Password } = req.body;

            if (!Username || !Password) {
                return ApiResponse.fail(
                    res,
                    "Username dan Password wajib diisi.",
                    400
                );
            }

            const user = await UserModel.login(
                Username,
                Password
            );

            if (!user) {
                return ApiResponse.fail(
                    res,
                    "Username atau Password salah.",
                    401
                );
            }

            const token = jwt.sign(
                {
                    Id: user.Id,
                    RoleId: user.RoleId,
                    Username: user.Username
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: process.env.JWT_EXPIRES_IN
                }
            );

            return ApiResponse.success(
                res,
                {
                    accessToken: token,
                    expiresIn: process.env.JWT_EXPIRES_IN,
                    user: {
                        Id: user.Id,
                        Username: user.Username,
                        RoleId: user.RoleId,
                        RoleName: user.Roles.Name
                    }
                },
                "Login berhasil."
            );

        } catch (err) {
            next(err);
        }

    }

}

module.exports = AuthController;