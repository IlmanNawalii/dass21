const bcrypt = require("bcrypt");
const BaseModel = require("./BaseModel");

class UserModel extends BaseModel {

    static tableName = "Users";

    static columns = `
        Id,
        RoleId,
        Username,
        Password,
        CreatedAt,
        UpdatedAt,
        IsDeleted,
        Role:Roles (
            Id,
            Name
        )
    `;
    static async login(username, password) {

        const { data, error } = await this.table()
            .select(`
                Id,
                RoleId,
                Username,
                Password,
                Roles (
                    Id,
                    Name
                )
            `)
            .eq("Username", username)
            .eq("IsDeleted", false)
            .maybeSingle();

        if (error)
            throw error;

        if (!data)
            return null;

        const validPassword = await bcrypt.compare(
            password,
            data.Password
        );

        if (!validPassword)
            return null;

        delete data.Password;

        return data;
    }
    static async getAll() {

        const { data, error } = await this.table()
            .select(this.columns)
            .eq("IsDeleted", false)
            .order("Id");

        if (error)
            throw error;

        return data;
    }

    static async getById(id) {

        const { data, error } = await this.table()
            .select(this.columns)
            .eq("Id", id)
            .eq("IsDeleted", false)
            .maybeSingle();

        if (error)
            throw error;

        return data;
    }

    static async create(user) {

        const {
            RoleId,
            Username,
            Password
        } = user;
        

        const hashedPassword = await bcrypt.hash(Password, 10);
        const { data, error } = await this.table()
            .insert({
                RoleId,
                Username,
                Password: hashedPassword,
                CreatedAt: new Date(),
                UpdatedAt: new Date(),
                IsDeleted: false
            })
            .select(this.columns)
            .single();

        if (error)
            throw error;

        return data;
    }

    static async update(id, user) {

        const {
            RoleId,
            Username,
            Password
        } = user;
        const hashedPassword = await bcrypt.hash(Password, 10);
        const { data, error } = await this.table()
            .update({
                RoleId,
                Username,
                Password: hashedPassword,
                UpdatedAt: new Date()
            })
            .eq("Id", id)
            .eq("IsDeleted", false)
            .select(this.columns)
            .maybeSingle();

        if (error)
            throw error;

        return data;
    }

    static async remove(id) {

        const { data, error } = await this.table()
            .update({
                IsDeleted: true,
                UpdatedAt: new Date()
            })
            .eq("Id", id)
            .eq("IsDeleted", false)
            .select(this.columns)
            .maybeSingle();

        if (error)
            throw error;

        return data;
    }

}

module.exports = UserModel;