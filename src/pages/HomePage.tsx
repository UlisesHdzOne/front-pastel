import { useNavigate } from "react-router-dom";
import { PageHeader } from "../components/PageHeader";
import { Users, Cake, ShoppingBag, TrendingUp } from "lucide-react";

const HomePage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Users,
      title: "Gestión de Clientes",
      description: "Administra el registro y seguimiento de tus clientes",
      action: () => navigate("/customers"),
      actionText: "Ver Clientes"
    },
    {
      icon: Cake,
      title: "Catálogos",
      description: "Gestiona porciones de pastel, sabores y extras",
      action: () => navigate("/catalogs/cake-portion"),
      actionText: "Ver Catálogos"
    },
    {
      icon: ShoppingBag,
      title: "Pedidos",
      description: "Controla tus órdenes y entregas",
      action: () => navigate("/orders"),
      actionText: "Próximamente"
    },
    {
      icon: TrendingUp,
      title: "Reportes",
      description: "Analiza el rendimiento de tu negocio",
      action: () => navigate("/reports"),
      actionText: "Próximamente"
    }
  ];

  const stats = [
    { label: "Clientes Activos", value: "127", change: "+12%" },
    { label: "Pedidos del Mes", value: "89", change: "+8%" },
    { label: "Productos", value: "24", change: "+2%" },
    { label: "Ingresos", value: "$12.5k", change: "+15%" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* PageHeader */}
        <PageHeader
          title="Prime Pastelería Hilda"
          description="Sistema de gestión para tu pastelería"
        />

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div key={`stat-${stat.label.replace(/\s+/g, '-').toLowerCase()}`} className="bg-white rounded-lg p-6 border border-border/60 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                  {stat.change}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature) => (
            <div key={`feature-${feature.title.replace(/\s+/g, '-').toLowerCase()}`} className="bg-white rounded-lg p-6 border border-border/60 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {feature.description}
                  </p>
                  <button
                    onClick={feature.action}
                    className={`inline-flex items-center gap-2 text-sm font-medium ${
                      feature.actionText === "Próximamente"
                        ? "text-gray-400 cursor-not-allowed"
                        : "text-blue-600 hover:text-blue-700"
                    } transition-colors`}
                    disabled={feature.actionText === "Próximamente"}
                  >
                    {feature.actionText}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-6 text-white">
          <h2 className="text-xl font-semibold mb-4">Acciones Rápidas</h2>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => navigate("/customers")}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
            >
              <Users className="w-4 h-4" />
              <span>Nuevo Cliente</span>
            </button>
            <button
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors cursor-not-allowed opacity-60"
              disabled
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Nuevo Pedido</span>
            </button>
            <button
              onClick={() => navigate("/catalogs/cake-portion")}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
            >
              <Cake className="w-4 h-4" />
              <span>Nueva Porción</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
