const gameConfig = {
    Facil: {
        name: "Facil",
        maxMistakes: 7,
        words: [
            "GATO", "PERRO", "CASA", "MESA", "LIBRO", "AGUA", "SOL", "LUNA",
            "PAN", "LECHE", "ROJO", "AZUL", "GRANDE", "FELIZ", "AMOR", "PAZ",
            "MAMA", "PAPA", "OSO", "FLOR", "ARBOL", "MANO", "OJO", "BOCA","NIÑO"
        ],
    },
    Medio: {
        name: "Medio",
        maxMistakes: 5,
        words: [
            "COMPUTADORA", "TELEFONO", "ESCUELA", "TRABAJO", "FAMILIA", "AMISTAD",
            "COCINAR", "ESTUDIAR", "ESCRIBIR", "CAMINAR", "DEPORTES", "MUSICA",
            "PELICULAS", "VACACIONES", "HOSPITAL", "MERCADO", "BIBLIOTECA", "PARQUE",
            "RESTAURANTE", "UNIVERSIDAD", "GENIAL", "PLAYA", "CIUDAD", "PUEBLO","ISABELLA"
        ],
    },
    Dificil: {
        name: "Dificil",
        maxMistakes: 3,
        words: [
            "EXTRAORDINARIO", "INCOMPRENSIBLE", "RESPONSABILIDAD", "ESTABLECIMIENTOS",
            "INTERNACIONALIZACION", "CONSTITUCIONALIDAD", "ELECTROENCEFALOGRAMA", 
            "OTORRINOLARINGOLOGIA", "PSICOFARMACOLOGIA", "NEUROPSICOLOGIA",
            "INMUNOELECTROFORESIS", "ESPECTROFOTOMETRÍA", "CARACTERIZACIÓN", "ESPECIALIZACION",
            "EXPERIMENTACION", "TRANSFORMACION", "ADMINISTRACION", "REPRESENTACION",
            "INTERCONTINENTAL", "MULTIDISCIPLINARIO", "ANTICONSTITUCIONAL", "DESAFORTUNADAMENTE",
            "EXTRAORDINARIAMENTE", "INCOMPRENSIBLEMENTE"
        ],
    }
};

function getCurrentModeConfig() {
    const currentPage = window.location.pathname.split('/').pop();
    if (currentPage.includes('Facil')) {
        return gameConfig.Facil;
    } else if (currentPage.includes('Medio')) {
        return gameConfig.Medio;
    } else if (currentPage.includes('Dificil')) {
        return gameConfig.Dificil;
    }
    return gameConfig.easy;
}
