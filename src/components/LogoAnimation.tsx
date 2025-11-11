
import { Link } from 'react-router-dom';

const LogoAnimation = () => {
  return (
    <Link to="/" className="focus:outline-none">
      <div className="flex items-center space-x-1 group">
        <div className="text-primary font-bold text-2xl transition-transform group-hover:rotate-12">
          a
        </div>
        <div className="text-foreground font-bold text-2xl transition-transform group-hover:scale-110">
          Kash
        </div>
      </div>
    </Link>
  );
};

export default LogoAnimation;