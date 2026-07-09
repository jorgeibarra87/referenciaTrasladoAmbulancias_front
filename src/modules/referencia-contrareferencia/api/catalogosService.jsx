import apiClientReferenciaContrareferencia from "./apiClienteReferenciaContrareferencia";

export const obtenerTiposTraslado = async () => {
    const response = await apiClientReferenciaContrareferencia.get('/catalogos/tipos-traslado');
    return response.data;
};

export const obtenerArchivos = async () => {
    const response = await apiClientReferenciaContrareferencia.get('/catalogos/archivos');
    return response.data;
};

export const obtenerAuxiliaresReferencia = async () => {
    const response = await apiClientReferenciaContrareferencia.get('/catalogos/auxiliares-referencia');
    return response.data;
};

export const obtenerAuxiliaresAmbulancia = async () => {
    const response = await apiClientReferenciaContrareferencia.get('/catalogos/auxiliares-ambulancia');
    return response.data;
};
