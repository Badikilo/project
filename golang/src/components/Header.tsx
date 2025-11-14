import { Home, Menu, User, Heart, Bell } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import logoImage from "figma:asset/4078354ea7d87173a875181b965639dc6a347a05.png";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img src={logoImage} alt="GoRent" className="h-10 w-10" />
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              GoRent
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-slate-700 hover:text-blue-600 transition-colors">
              Find Property
            </a>
            <a href="#" className="text-slate-700 hover:text-blue-600 transition-colors">
              List Property
            </a>
            <a href="#" className="text-slate-700 hover:text-blue-600 transition-colors">
              My Bookings
            </a>
            <a href="#" className="text-slate-700 hover:text-blue-600 transition-colors">
              Support
            </a>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative">
              <Heart className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
            </Button>
            <Button variant="outline" className="gap-2">
              <User className="h-4 w-4" />
              Sign In
            </Button>
            <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600">
              Sign Up
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="h-6 w-6" />
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col gap-4">
              <a href="#" className="text-slate-700 hover:text-blue-600 transition-colors">
                Find Property
              </a>
              <a href="#" className="text-slate-700 hover:text-blue-600 transition-colors">
                List Property
              </a>
              <a href="#" className="text-slate-700 hover:text-blue-600 transition-colors">
                My Bookings
              </a>
              <a href="#" className="text-slate-700 hover:text-blue-600 transition-colors">
                Support
              </a>
              <div className="flex flex-col gap-2 pt-4 border-t">
                <Button variant="outline" className="gap-2 w-full">
                  <User className="h-4 w-4" />
                  Sign In
                </Button>
                <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 w-full">
                  Sign Up
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}