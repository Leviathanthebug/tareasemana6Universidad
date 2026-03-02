const express = require('express');
const Alumno = require('./modelos/Alumno');


const app = express();


app.use(express.json());


const Asignatura = require('./modelos/Asignatura');

app.get('/api/asignaturas', async (req, res) => {
    try {
        const asignaturas = await Asignatura.findAll();
        res.status(200).json(asignaturas);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener asignaturas', error });
    }
});

app.get('/api/asignaturas/alumno/:alumnoId', async (req, res) => {
    try {
        const asignaturas = await Asignatura.findAll({
            where: { alumnoId: req.params.alumnoId }
        });
        res.status(200).json(asignaturas);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener asignaturas del alumno', error });
    }
});

app.post('/api/asignaturas', async (req, res) => {
    try {
        const asignatura = await Asignatura.create(req.body);
        res.status(201).json(asignatura);
    } catch (error) {
        res.status(500).json({ message: 'Error al crear asignatura', error });
    }
});


app.put('/api/asignaturas/:id', async (req, res) => {
    try {
        const [updated] = await Asignatura.update(req.body, {
            where: { idAsignatura: req.params.id }
        });
        if (updated) {
            const asignaturaActualizada = await Asignatura.findByPk(req.params.id);
            res.status(200).json(asignaturaActualizada);
        } else {
            res.status(404).json({ message: 'Asignatura no encontrada' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar asignatura', error });
    }
});


app.delete('/api/asignaturas/:id', async (req, res) => {
    try {
        const deleted = await Asignatura.destroy({
            where: { idAsignatura: req.params.id }
        });
        if (deleted) {
            res.status(200).json({ message: 'Asignatura eliminada correctamente' });
        } else {
            res.status(404).json({ message: 'Asignatura no encontrada' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar asignatura', error });
    }
});

app.get('/api/alumnos', async (req, res)=> {

    try {

        //select *from alumnos 

        const alumnos = await Alumno.findAll();

        if(alumnos.length > 0){
            res.status(200).json(alumnos);
        }
        else{
            res.status(402).json({message: 'No se encontraron alumnos'});
        }
    } catch (error) {
      res.status(500).json({message: 'Error al obtener los alumnos'});  
    }
});

app.post('/api/alumnos', async (req, res)=> {

    try {

        //insert into alumnos (nombre, email, curso) values (?, ?, ?);

        const alumnos= await Alumno.create(req.body);

        if(alumnos){
            res.status(200).json(alumnos);
        }
        else{
            res.status(402).json({message: 'Error al guatdar alumnos' + error});
        }


    } catch (error) {
        res.status(500).json({message: 'Error al guatdar alumnos' + error});  
    }
})


app.put('/api/alumnos/:id', async (req, res)=> {
    try {

            //update alumnos set nombre = ?, email = ?, curso = ? where id = ?;
        const alumnos= await Alumno.update(req.body,
             {where: {idAlumno: req.params.id}}
            );
        if(alumnos){
            res.status(200).json(alumnos);
        }
        else{
            res.status(402).json({message: 'Error al guatdar alumnos' + error});
        }
    } catch (error) {
        res.status(500).json({message: 'Error al guatdar alumnos' + error});  
    }
})

app.delete('/api/alumnos/:id', async (req, res)=> {

    try {

        //delete from alumnos where id = ?;
        const alumnos= await Alumno.destroy({where: {idAlumno: req.params.id}});
        if(alumnos){
            res.status(200).json({message: 'Alumno eliminado correctamente'});
        }
        else{
            res.status(402).json({message: 'Error al guatdar alumnos' + error});
        }
        
    } catch (error) {
        res.status(500).json({message: 'Error al guatdar alumnos' + error});  
    }
})


app.listen(5000, () => {   
    console.log('Server is running on port 5000');
});