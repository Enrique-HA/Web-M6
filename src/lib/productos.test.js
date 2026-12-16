import { describe, it, expect, beforeEach } from "vitest";
import { validarProducto } from "./productos.js";

describe("validarProducto", () => {
  let body;

  beforeEach(() => {
    body = {
      nombre: "Camisa de lino",
      precio: 49.9,
      categoria: "camisas",
      descripcion: "Una camisa ligera.",
    };
  });

  describe("con datos válidos", () => {
    it("devuelve el producto preparado y ningún error", () => {
      
      const resultado = validarProducto(body);

      
      expect(resultado).toEqual({
        datos: {
          slug: "camisa-de-lino",
          nombre: "Camisa de lino",
          precio: 49.9,
          categoria: "CAMISAS",
          descripcion: "Una camisa ligera.",
        },
        errores: [],
      });
    });

    it("recorta los espacios de nombre, categoría y descripción", () => {
      body.nombre = "  Camisa azul  ";
      body.categoria = "  camisas  ";
      body.descripcion = "  Muy cómoda.  ";

      const { datos } = validarProducto(body);

      expect(datos.nombre).toBe("Camisa azul");
      expect(datos.categoria).toBe("CAMISAS");
      expect(datos.descripcion).toBe("Muy cómoda.");
    });

    it("acepta la categoría escrita con cualquier mezcla de mayúsculas", () => {
      body.categoria = "PaNtAlOnEs";

      expect(validarProducto(body).datos.categoria).toBe("PANTALONES");
    });

    it("acepta las cuatro categorías de producto", () => {
      const categorias = ["camisas", "pantalones", "accesorios", "chaquetas"];

      categorias.forEach((categoria) => {
        expect(validarProducto({ ...body, categoria }).errores).toEqual([]);
      });
    });

    it("descarta las propiedades que no forman parte de un producto", () => {
      body.esAdmin = true;

      expect(Object.keys(validarProducto(body).datos)).not.toContain("esAdmin");
    });

    it("no modifica el objeto que recibe", () => {
      body.nombre = "  Camisa  ";
      const copia = { ...body };

      validarProducto(body);

      expect(body).toEqual(copia);
    });
  });

  describe("slug", () => {

    it("usa el slug recibido, normalizado, en lugar del nombre", () => {
      body.slug = "  Oferta de VERANO ";

      expect(validarProducto(body).datos.slug).toBe("oferta-de-verano");
    });

    it("usa el nombre si el slug está en blanco", () => {
      body.slug = "   ";

      expect(validarProducto(body).datos.slug).toBe("camisa-de-lino");
    });

    it("usa el nombre si el slug no es un texto", () => {
      body.slug = 123;

      expect(validarProducto(body).datos.slug).toBe("camisa-de-lino");
    });

    it("da error si del nombre no sale ningún slug", () => {
      body.nombre = "!!!";

      expect(validarProducto(body)).toEqual({
        datos: null,
        errores: ["no se puede generar un slug a partir del nombre"],
      });
    });
  });

  describe("cuerpo que no es un objeto", () => {

    it("no lanza ninguna excepción con null", () => {
      expect(() => validarProducto(null)).not.toThrow();
    });
  });

  describe("campos de texto", () => {
    it("con un objeto vacío devuelve los cuatro errores a la vez", () => {
      const { datos, errores } = validarProducto({});

      expect(datos).toBeNull();
      expect(errores).toEqual([
        "nombre es obligatorio",
        "categoria es obligatoria",
        "descripcion es obligatoria",
        "precio debe ser un número mayor que 0",
      ]);
    });

    it("rechaza un nombre formado solo por espacios", () => {
      body.nombre = "    ";

      expect(validarProducto(body).errores).toEqual(["nombre es obligatorio"]);
    });

    it("rechaza un nombre que no es texto", () => {
      body.nombre = 123;

      expect(validarProducto(body).errores).toContain("nombre es obligatorio");
    });

    it("rechaza una descripción vacía", () => {
      body.descripcion = "";

      expect(validarProducto(body).errores).toEqual(["descripcion es obligatoria"]);
    });

    it("rechaza una categoría que no existe e indica las permitidas", () => {
      body.categoria = "zapatos";

      const { errores } = validarProducto(body);

      expect(errores).toHaveLength(1);
      expect(errores[0]).toBe(
        "categoria no válida (permitidas: camisas, pantalones, accesorios, chaquetas)"
      );
    });

    it("rechaza 'todo', que es un filtro y no una categoría de producto", () => {
      body.categoria = "todo";

      expect(validarProducto(body).datos).toBeNull();
    });
  });

  describe("precio", () => {
    it("acepta el precio mínimo de un céntimo", () => {
      body.precio = 0.01;

      expect(validarProducto(body).datos.precio).toBe(0.01);
    });

    it("redondea a dos decimales", () => {
      body.precio = 19.999;

      expect(validarProducto(body).datos.precio).toBe(20);
    });

    it("limpia los errores de coma flotante", () => {
      body.precio = 0.1 + 0.2;

      expect(validarProducto(body).datos.precio).toBe(0.3);
    });
  });
});