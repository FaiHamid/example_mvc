import { DataTypes } from "sequelize";
import { sequelize } from "../db";

export const User = sequelize.define('user', {
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        types: DataTypes.STRING,
        allowNull: false
    }
});