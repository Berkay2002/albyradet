import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Linkedin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-background text-muted-foreground py-8 px-4 md:px-8 border-t border-border">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-stretch gap-8 md:gap-12 lg:gap-20 justify-center">
          {/* Logo and Social Media Section */}
          <div className="flex flex-col items-center justify-center mb-8 md:mb-0">
            <div className="relative w-56 h-20 sm:w-64 sm:h-24">
              <div className="h-full w-full">
                <Image
                  src="/logo/Vit transparant.png"
                  alt="Albyrådet Logo"
                  fill
                  className="object-contain object-center"
                  sizes="(max-width: 640px) 220px, (max-width: 768px) 300px, 600px"
                  priority
                />
              </div>
            </div>

            {/* Social Media Icons */}
            <div className="flex space-x-4 mt-4 ml-1">
              <Link
                href="#"
                className="p-2 rounded-full bg-muted hover:bg-primary transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                aria-label="Facebook"
              >
                <Facebook size={24} aria-hidden="true" />
              </Link>
              <Link
                href="#"
                className="p-2 rounded-full bg-muted hover:bg-primary transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                aria-label="Instagram"
              >
                <Instagram size={24} aria-hidden="true" />
              </Link>
              <Link
                href="#"
                className="p-2 rounded-full bg-muted hover:bg-primary transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Contact Information */}
          <div className="flex flex-col justify-center text-center md:text-left text-sm md:text-base gap-2">
            <h3 className="text-xl font-medium mb-3 text-primary">Kontakt</h3>
            <div className="space-y-1 text-muted-foreground">
              <p>Org-nummer: 802513-0421</p>
              <p className="font-medium text-muted-foreground">Albyrådet</p>
              <p>Alhagsvägen 42, tr 5</p>
              <p>145 59 Norsborg</p>
              <Link
                href="mailto:kontakt@albyradet.se"
                className="inline-block mt-2 text-primary hover:text-primary/80 transition-colors duration-200 hover:underline focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                aria-label="Email kontakt@albyradet.se"
              >
                kontakt@albyradet.se
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
