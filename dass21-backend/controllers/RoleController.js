const RoleModel = require("../models/RoleModel");
const ApiResponse = require("../utils/ApiResponse");

class RoleController {

    static async getAll(req, res, next) {

        try {

            const data = await RoleModel.getAll();

            return ApiResponse.success(res, data);

        } catch (err) {
            next(err);
        }

    }

    static async getById(req, res, next) {

        try {

            const { id } = req.params;

            const data = await RoleModel.getById(id);

            if (!data) {
                return ApiResponse.fail(res, "Role tidak ditemukan.", 404);
            }

            return ApiResponse.success(res, data);

        } catch (err) {
            next(err);
        }

    }

    static async create(req, res, next) {

        try {

            const data = await RoleModel.create(req.body);

            return ApiResponse.success(
                res,
                data,
                "Role berhasil ditambahkan."
            );

        } catch (err) {
            next(err);
        }

    }

    static async update(req, res, next) {

        try {

            const { id } = req.params;

            const data = await RoleModel.update(id, req.body);

            if (!data) {
                return ApiResponse.fail(res, "Role tidak ditemukan.", 404);
            }

            return ApiResponse.success(
                res,
                data,
                "Role berhasil diupdate."
            );

        } catch (err) {
            next(err);
        }

    }

    static async delete(req, res, next) {

        try {

            const { id } = req.params;

            const data = await RoleModel.delete(id);

            if (!data) {
                return ApiResponse.fail(res, "Role tidak ditemukan.", 404);
            }

            return ApiResponse.success(
                res,
                data,
                "Role berhasil dihapus."
            );

        } catch (err) {
            next(err);
        }

    }

}

module.exports = RoleController;