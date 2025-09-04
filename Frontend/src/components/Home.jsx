import { useEffect, useState } from "react";
import axios from "axios";
import { ENDPOINTS, URL_SOCIOS } from "../endpoints/endpoints";

export const Home = () => {
  const [socios, setSocios] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async (url, setter, errorMsg) => {
      try {
        const res = await axios.get(ENDPOINTS + url);
        setter(res.data);
      } catch (err) {
        setError(errorMsg);
        console.error(err);
      }
    };
    fetchData(URL_SOCIOS, setSocios, "Error al obtener los socios");
    }, []);

  return (
    <div>
      <h1>Socios</h1>
      <table border="1">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Email</th>
            <th>Telefono</th>
            <th>Fecha Nacimiento</th>
            <th>Fecha Registro</th>
          </tr>
        </thead>
        <tbody>
          {socios.map((socios) => (
            <tr key={socios.id_socio}>
              <td>{socios.nombre}</td>
              <td>{socios.apellido}</td>
              <td>{socios.email}</td>
              <td>{socios.telefono}</td>
              <td>{socios.fecha_nacimiento}</td>
              <td>{socios.fecha_registro}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {error && <p>{error}</p>}
    </div>
  );
}