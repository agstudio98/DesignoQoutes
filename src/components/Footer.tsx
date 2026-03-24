export function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-white/10 py-12 px-8 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
        <div>
          <h3 className="text-2xl text-primary-yellow logo-font mb-4">DesignoQuotes</h3>
          <p className="text-gray-400">
            La comunidad definitiva para diseñadores. Debate, comparte y descarga las mejores herramientas.
          </p>
        </div>
        <div>
          <h4 className="text-xl text-dark-orange mb-4 underline decoration-crimson underline-offset-4">Explorar</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-primary-yellow transition-colors">Tendencias</a></li>
            <li><a href="#" className="hover:text-primary-yellow transition-colors">Usuarios Pro</a></li>
            <li><a href="#" className="hover:text-primary-yellow transition-colors">Softwares</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xl text-dark-orange mb-4 underline decoration-crimson underline-offset-4">Comunidad</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-primary-yellow transition-colors">Foros</a></li>
            <li><a href="#" className="hover:text-primary-yellow transition-colors">Reglas</a></li>
            <li><a href="#" className="hover:text-primary-yellow transition-colors">Soporte</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-white/5 text-center text-gray-500">
        <p>Desarrollado por <span className="text-primary-yellow font-bold">Ag Studio's 2026</span></p>
        <p className="mt-2 text-xs opacity-50 italic">"Diseñando el futuro, citando la creatividad."</p>
      </div>
    </footer>
  );
}
