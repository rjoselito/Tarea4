let mysql=require('mysql')

let conexion=mysql.createConnection({
    host:'localhost',
    database:'bdcolegio',
    user:'root',
    password:''
});

conexion.connect((error) => {
    if (error) {
        throw error;
    } else {    
        console.log('Conexión exitosa a la base de datos');
    }
});

/*conexion.query('INSERT INTO cursos (NomCur, Creditos, Instructor) VALUES ("Python", "5", "Joselito")', (error, result) => {
    if (error) {
        throw error;
    } else {
        console.log('Registro insertado con éxito', result);
    }
});

conexion.query(
  'UPDATE cursos SET NomCur="Iot", Creditos=2, Instructor="Pancho" WHERE id = 1',
  (error, result) => {
    if (error) {
      throw error;
    } else {
      console.log('Registro Modificado', result);
    }
  }
);*/

conexion.query('DELETE FROM cursos where id=4',(error,result)=>{
    if (error) {
        throw error;
    } else {
        console.log('Registro Eliminado', result);
    }
})

conexion.query("SELECT * FROM cursos", (error, filas) => {
    if (error) {
        throw error;
    } else {
        filas.forEach(fila => {
            console.log(fila);
        });
    }
});

conexion.end();