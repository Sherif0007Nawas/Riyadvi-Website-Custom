import { useParams } from "react-router-dom";
import { services } from "../../data/services";

export default function ServiceLoader() {
  const { id } = useParams();

  const service = services.find((s) => s.id === id);

  if (!service) return <h2 className="text-center mt-10">Service not found</h2>;

  const ServiceComponent = service.component;
  return <ServiceComponent />;
}
