import WebDevelopment from "../pages/services/WebDevelopment";
import AppDevelopment from "../pages/services/AppDevelopment";
import DigitalMarketing from "../pages/services/DigitalMarketing";
import ARVR from "../pages/services/ARVR";
import ThreeDModeling from "../pages/services/ThreeDModeling";
import UIUXDesign from "../pages/services/UIUXDesign";

export const services = [
  { id: "web-development", title: "Web Development", description: "Responsive, SEO-optimized websites.", icon: "💻", component: WebDevelopment },
  { id: "app-development", title: "App Development", description: "Cross-platform mobile apps for growth.", icon: "📱", component: AppDevelopment },
  { id: "digital-marketing", title: "Digital Marketing", description: "SEO, Ads & Social Media strategies.", icon: "📢", component: DigitalMarketing },
  { id: "arvr", title: "AR/VR", description: "Immersive training & interactive solutions.", icon: "🕶️", component: ARVR },
  { id: "3d-modeling", title: "3D Modeling", description: "High-quality models for products & AR/VR.", icon: "🎨", component: ThreeDModeling },
  { id: "ui-ux-design", title: "UI/UX Design", description: "Engaging and user-friendly digital experiences.", icon: "✨", component: UIUXDesign },
];
