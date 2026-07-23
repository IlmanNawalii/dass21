const supabase = require("../config/supabase");

class BaseModel {

    static schema = "dass21";
    static tableName = "";

    static table() {
        return supabase
            .schema(this.schema)
            .from(this.tableName);
    }

}

module.exports = BaseModel;