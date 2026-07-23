const BaseModel = require("./BaseModel");

class RoleModel extends BaseModel {

    static tableName = "Roles";

    static columns =
        "Id, Name, CreatedAt, UpdatedAt, IsDeleted";

    static async getAll() {

        const { data, error } = await this.table()
            .select(this.columns)
            .eq("IsDeleted", false)
            .order("Id");

        if (error) throw error;

        return data;
    }

    static async getById(id) {

        const { data, error } = await this.table()
            .select(this.columns)
            .eq("Id", id)
            .eq("IsDeleted", false)
            .maybeSingle();

        if (error) throw error;

        return data;
    }

    static async create(role) {

        const { name } = role;

        const { data, error } = await this.table()
            .insert({
                Name: name,
                CreatedAt: new Date(),
                UpdatedAt: new Date(),
                IsDeleted: false
            })
            .select(this.columns)
            .single();

        if (error) throw error;

        return data;
    }

    static async update(id, role) {

        const { name } = role;

        const { data, error } = await this.table()
            .update({
                Name: name,
                UpdatedAt: new Date()
            })
            .eq("Id", id)
            .eq("IsDeleted", false)
            .select(this.columns)
            .maybeSingle();

        if (error) throw error;

        return data;
    }

    static async delete(id) {

        const { data, error } = await this.table()
            .update({
                IsDeleted: true,
                UpdatedAt: new Date()
            })
            .eq("Id", id)
            .eq("IsDeleted", false)
            .select(this.columns)
            .maybeSingle();

        if (error) throw error;

        return data;
    }

}

module.exports = RoleModel;