/**
 *
 * Recibe => Icono, Titulo del item,
 *
 * Props
 */
import { Link } from "react-router-dom";

interface Props {
  icon?: React.ReactNode;
  text?: string;
  active?: boolean;
  to: string;
}

export const NavLink = ({ icon, text, active = false, to }: Props) => {
  return (
    <Link to={to}
      className={`flex gap-1 items-center px-3  py-2 rounded-md text-sm}
    ${active ? "bg-green-700 text-white" : "text-gray-300 hover:bg-green-700 hover:text-white"}`}
    >
      {icon}
      <span>{text}</span>
    </Link>
  );
};
