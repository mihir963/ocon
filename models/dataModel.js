// Placeholder for data model
// This will depend on the final database choice (e.g. MongoDB/Mongoose or MySQL)

class DataModel {
    static async getAll() {
        return [];
    }
    
    static async create(data) {
        return { id: Date.now(), ...data };
    }
}

module.exports = DataModel;
