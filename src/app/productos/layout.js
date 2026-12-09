
export default function ProductosLayout({ children }) {
  return (
    <div className="products-layout">
      <aside className="products-sidebar">
        <p className="sidebar-title">EXPLORAR</p>

        <nav className="sidebar-navigation">
          <p className="sidebar-category">Categorías</p>

          <ul>
            <li>Todo</li>
            <li>Camisas</li>
            <li>Pantalones</li>
            <li>Chaquetas</li>
            <li>Accesorios</li>
          </ul>

          <p className="sidebar-category">Colecciones</p>

          <ul>
            <li>Nueva temporada</li>
            <li>Esenciales</li>
          </ul>
        </nav>
      </aside>

      <section className="products-content">
        {children}
      </section>
    </div>
  );
}
