
import { Home, BookOpen, Library } from 'lucide-react';

const icons = {
  home: Home,
  poesias: BookOpen,
  livros: Library,
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = icons[name];
  return <LucideIcon {...props} />;
};

export default Icon;
