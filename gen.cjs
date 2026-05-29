const fs = require('fs');
const path = require('path');
const baseDir = path.join(process.cwd(), 'public', 'imagenes', 'proyectos');
const gallery = {};
const folders = ['construccion-comercial', 'remodelaciones', 'electrificacion', 'electrificacion-subterranea', 'acabados-especializados', 'roofing', 'servicios-generales'];

folders.forEach(folder => {
  const dirPath = path.join(baseDir, folder);
  gallery[folder] = [];
  if (fs.existsSync(dirPath)) {
    const files = fs.readdirSync(dirPath);
    files.forEach(file => {
      if (file.match(/\.(jpeg|jpg|png|webp)$/i)) {
        gallery[folder].push('/imagenes/proyectos/' + folder + '/' + file);
      }
    });
  }
});

console.log('const PROJECTS_GALLERY = ' + JSON.stringify(gallery, null, 2) + ';');
