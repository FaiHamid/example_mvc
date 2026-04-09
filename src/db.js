import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize('test', 'postgres', '9799', {
  host: 'localhost',
  dialect: 'postgres'
});