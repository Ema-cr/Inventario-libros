const inventarioLibros = [
  {
    titulo: 'Cien años de seriedad',
    autor: 'Gabrielle Garcez Márquia',
    disponible: true,
  },
  {
    titulo: 'Crespusculo',
    autor: 'Mauricio Cardenaz',
    disponible: false,
  },
  {
    titulo: 'La niña la pinta y la santamaria',
    autor: 'Donald Trump',
    disponible: true,
  },
];

const inventarioLibrosCopy = [...inventarioLibros];

inventarioLibrosCopy.push({
  titulo: 'Luna de Pluton',
  autor: 'Dross',
  disponible: true,
});

const librosDisponibles = inventarioLibrosCopy.filter((libro) => libro.disponible);

const { titulo, autor } = librosDisponibles[0];
console.log(`Te recomendamos leer "${titulo}", de ${autor}.`);