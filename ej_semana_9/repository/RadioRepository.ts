import { Emisora, Emisoras } from "../model/Types";

const API_BASE = "https://nl1.api.radio-browser.info/json";

export async function consultarEmisoras(nombre: string, offset: number = 0, limit: number = 10): Promise<Emisoras> {
  const url = `${API_BASE}/stations/byname/${encodeURIComponent(nombre)}?offset=${offset}&limit=${limit}`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'User-Agent': 'RadiosMundo/1.0',
      },
    });

    if (!response.ok) {
      throw new Error(`Error en la consulta: ${response.statusText}`);
    }

    const data = await response.json();

    const emisoras: Emisoras = data.map((item: any) => {
      const tags: string[] = item.tags 
        ? item.tags.split(',').slice(0, 8) 
        : [];
      
      return {
        id: item.stationuuid,
        nombre: item.name,
        icono: item.favicon && item.favicon.trim() !== '' 
          ? item.favicon 
          : 'https://cdn-icons-png.flaticon.com/512/103/103173.png',
        tags: tags,
        pais: item.country,
        codigoPais: item.countrycode,
        idioma: item.language,
        url: item.url_resolved,
      };
    });

    return emisoras;
  } catch (error) {
    console.error("Error al consultar emisoras:", error);
    throw error;
  }
}
