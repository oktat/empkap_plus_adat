import sequelize from '../database/database.js'
import { DataTypes } from 'sequelize'
import Rank from './rank.js'
import Project from './project.js'
import EmployeeProject from './employeeProject.js'

const Employee = sequelize.define('employee', {
  name: { type: DataTypes.STRING }
})

Employee.belongsTo(Rank)
Rank.hasMany(Employee)

Employee.belongsToMany(Project, { through: EmployeeProject })
Project.belongsToMany(Employee, { through: EmployeeProject })

export default Employee
