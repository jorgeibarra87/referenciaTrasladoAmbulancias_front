import { HashRouter, Routes, Route } from 'react-router-dom'
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { obtenerToken } from '../../actions/loginActions';
import FormSolDocumento from '../forgetpass/FormSolDocumento';
import { getDinamicaRoutes } from '../../modules/dinamica';
import { getAppRoutes } from '../../shared';
import { getMonitorizacionHcRoutes } from '../../modules/monitorizacionHc';
import { getRehabilitacionRoutes } from '../../modules/rehabilitacion';
import { getReferenciacontrarreferenciaRoutes } from '../../modules/referencia-contrareferencia';
import { getNutricionRoutes } from '../../modules/nutricion';
import { getSistemasRoutes } from '../../modules/sistemas';
import { getFacturacionRoutes } from '../../modules/facturacion';

export default function RutasConfig() {

    const state = useSelector(state => state.login);
    const [isLogged, setIsLogged] = useState(false);
    const [loading, setLoading] = useState(true);
    const dispatch = useDispatch();

    useEffect(() => {
        // Maneja la carga del token y actualiza el estado de carga
        setLoading(true);
        //dispatch({ type: 'OBTENER_TOKEN' }); // Acción síncrona
        dispatch(obtenerToken());
        setLoading(false);
    }, [dispatch]);

    useEffect(() => {
        if (state.token !== null) {
            setIsLogged(true);
        }
        else {
            setIsLogged(false);
        }
    }, [state])

    useEffect(() => {
        const isDevMode = window.env?.VITE_DEV_MODE === "true";

        if (isDevMode && !state.token) {
            const tokenReal = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI4NzA2OTY0MCIsImF1dGhvcml0aWVzIjoiUk9MRV9BRE1JTklTVFJBRE9SIiwibmFtZV91c2VyIjoiSk9SR0UgQVJNQU5ETyBJQkFSUkEgUEFMQUNJT1MiLCJpYXQiOjE3NzU3Mzc4ODcsImV4cCI6MTc3NTczODQ4N30.sZ8Hq27bsosfrsNWnv6uq36bsqp4uP06sLMGdLSQn08";

            dispatch({
                type: "INICIAR_SESION",
                payload: {
                    jwt: tokenReal,
                    refreshToken: "fake-refresh"
                }
            });
        }
    }, [dispatch, state.token]);

    return (
        <HashRouter>
            <Routes>
                {getAppRoutes(isLogged, loading)}
                <Route path='/dinamica'> {getDinamicaRoutes(isLogged, loading)} </Route>
                <Route path='/referenciacontrareferencia'> {getReferenciacontrarreferenciaRoutes(isLogged, loading)} </Route>
                <Route path='/rehabilitacion'> {getRehabilitacionRoutes(isLogged, loading)}</Route>
                <Route path='/nutricion'>{getNutricionRoutes(isLogged, loading)} </Route>
                <Route path='/monitorizacionhc'> {getMonitorizacionHcRoutes(isLogged, loading)} </Route>
                <Route path="/sistemas">{getSistemasRoutes(isLogged, loading)}</Route>
                <Route path='/facturacion'>{getFacturacionRoutes(isLogged, loading)}</Route>
                <Route path='/password'>
                    <Route path='documento' element={<FormSolDocumento />} />
                </Route>
            </Routes>
        </HashRouter>
    )
}
