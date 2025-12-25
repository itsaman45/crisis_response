import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Resource = sequelize.define("Resource", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  type: {
    type: DataTypes.ENUM(
      "AMBULANCE",
      "BOAT",
      "VOLUNTEER",
      "NGO",
      "FIRE_TRUCK"
    ),
    allowNull: false
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  available: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  wardId: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
});

export default Resource;
