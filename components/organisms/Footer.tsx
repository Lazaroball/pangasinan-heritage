import Link from "next/link";
import { Icon } from "@/components/atoms/Icon";
import { Typography } from "@/components/atoms/Typography";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/heritage-sites", label: "Heritage Sites" },
  { href: "/destinations", label: "Destinations" },
  { href: "/about", label: "About" },
];

export function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="max-w-content mx-auto px-4 md:px-8 py-12 grid gap-10 sm:grid-cols-2 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 font-semibold text-lg mb-3">
            <Icon name="leaf" size={20} />
            Pangasinan Heritage
          </div>
          <Typography variant="small" className="text-white/80">
            A digital showcase of Pangasinan&apos;s natural landscapes and cultural heritage,
            built to help visitors and residents discover the province.
          </Typography>
        </div>

        <nav aria-label="Footer">
          <Typography variant="caption" className="text-white/60 mb-3 block">
            Navigate
          </Typography>
          <ul className="flex flex-col gap-2">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/85 hover:text-white transition-colors
                             focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <Typography variant="caption" className="text-white/60 mb-3 block">
            About this project
          </Typography>
          <Typography variant="small" className="text-white/80">
            Created as a digital heritage and tourism showcase highlighting the province of
            Pangasinan, Philippines.
          </Typography>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="max-w-content mx-auto px-4 md:px-8 py-4">
          <Typography variant="caption" className="text-white/60">
            © {new Date().getFullYear()} Pangasinan Heritage Digital Showcase.
          </Typography>
        </div>
      </div>
    </footer>
  );
}