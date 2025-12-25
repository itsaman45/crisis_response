import sequelize from "../config/database.js";

import Ward from "./ward.model.js";
import User from "./user.model.js";
import Incident from "./incident.model.js";
import Resource from "./resource.model.js";

// Relationships
Ward.hasMany(User, { foreignKey: "wardId" });
User.belongsTo(Ward, { foreignKey: "wardId" });

Ward.hasMany(Incident, { foreignKey: "wardId" });
Incident.belongsTo(Ward, { foreignKey: "wardId" });
Ward.hasMany(Resource, { foreignKey: "wardId" });
Resource.belongsTo(Ward, { foreignKey: "wardId" });

const db = {
  sequelize,
  Ward,
  User,
  Incident,
  Resource
};

export default db;
