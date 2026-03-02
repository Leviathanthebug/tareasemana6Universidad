const { DataTypes } = require('sequelize');
const sequelize = require('../db/conexion');
const Alumno = require('./Alumno'); 

const Asignatura = sequelize.define('asignatura', {
    idAsignatura: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    nombreAsignatura: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    descripcion: {
        type: DataTypes.STRING,
    },
    alumnoId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Alumno,
            key: 'idAlumno'
        }
    }
}, {
    tableName: 'asignatura',
    timestamps: false
});

Alumno.hasMany(Asignatura, { foreignKey: 'alumnoId' });
Asignatura.belongsTo(Alumno, { foreignKey: 'alumnoId' });

module.exports = Asignatura;