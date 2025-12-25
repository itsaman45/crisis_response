import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Incident = sequelize.define("Incident", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  type: {
    type: DataTypes.STRING,
    allowNull: false
  },
  severity: {
    type: DataTypes.ENUM("LOW", "MEDIUM", "HIGH"),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM(
      "NEW",
      "ASSIGNED",
      "IN_PROGRESS",
      "ESCALATED",
      "RESOLVED"
    ),
    defaultValue: "NEW"
  },
  latitude: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  longitude: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  wardId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  escalationLevel: {
  type: DataTypes.ENUM("WARD", "CITY", "NGO"),
  defaultValue: "WARD"
 },
 escalationReason: {
  type: DataTypes.STRING,
  allowNull: true
 }
});

export default Incident;
