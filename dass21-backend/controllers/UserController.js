const UserModel = require("../models/UserModel");
const ApiResponse = require("../utils/ApiResponse");

class UserController {

    static async getAll(req, res, next) {

        try {

            const data = await UserModel.getAll();

            return ApiResponse.success(res, data);

        } catch (err) {
            next(err);
        }

    }

    static async getById(req, res, next) {

        try {

            const { id } = req.params;

            const data = await UserModel.getById(id);

            if (!data)
                return ApiResponse.fail(res, "User tidak ditemukan.", 404);

            return ApiResponse.success(res, data);

        } catch (err) {
            next(err);
        }

    }

    static async create(req, res, next) {

        try {

            const data = await UserModel.create(req.body);

            return ApiResponse.success(
                res,
                data,
                "User berhasil ditambahkan."
            );

        } catch (err) {
            next(err);
        }

    }

    static async update(req, res, next) {

        try {

            const { id } = req.params;

            const data = await UserModel.update(id, req.body);

            if (!data)
                return ApiResponse.fail(res, "User tidak ditemukan.", 404);

            return ApiResponse.success(
                res,
                data,
                "User berhasil diupdate."
            );

        } catch (err) {
            next(err);
        }

    }

    static async remove(req, res, next) {

        try {

            const { id } = req.params;

            const data = await UserModel.remove(id);

            if (!data)
                return ApiResponse.fail(res, "User tidak ditemukan.", 404);

            return ApiResponse.success(
                res,
                data,
                "User berhasil dihapus."
            );

        } catch (err) {
            next(err);
        }

    }

}

module.exports = UserController;