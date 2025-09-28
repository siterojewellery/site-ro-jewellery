import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-petroleo text-brancoPerola py-8 px-4">
      <div className="container mx-auto flex flex-col items-center text-center">
        <Link to="/" aria-label="Página Inicial">
          <img
            src={"/logo-branco-perola.svg"}
            alt="Rosana Jewellery"
            className="h-12 mb-4"
            loading="lazy"
            width="84"
            height="91"
          />
        </Link>
        <p className="font-MontserratRegular text-sm">
          Copyright © {year} - Todos os direitos reservados.
        </p>
        <p className="font-MontserratRegular text-xs mt-1">
          <a 
            href="https://fgvjr.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:underline"
          >Desenvolvido pela FGV Jr.
          </a>
        </p>
      </div>
    </footer>
  );
}