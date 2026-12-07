const TELEFONO_REGEX = /^3\d{9}$/;

export function validarReserva({equipo, celular}){
    const errores = {};
    if(equipo.trim() === '' || equipo.trim().length < 3){
        errores.equipo = 'Escribe el nombre del equipo (mínimo 3 letras).';
    }
    if(celular.trim() === '' || !TELEFONO_REGEX.test(celular.trim())){
        errores.celular = 'Escribe un celular de 10 dígitos que empiece por 3.';
    }
    return errores;
}