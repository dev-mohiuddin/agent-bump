"use client";

import React, { useState } from "react";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { logo, textLogo } from "@/assets";
import clsx from "clsx";
import { Link } from "react-router-dom";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "Features", href: "#features" },
  { name: "About Us", href: "#about" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Pricing", href: "#pricing" },
  { name: "Contact", href: "#contact" },
  { name: "FAQ", href: "#faq" },
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("Home");

  return (
    <>
      <nav className="fixed bg-white dark:bg-background top-0 w-full z-50  border-b">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            to={"#home"}
            className="text-xl font-bold select-none cursor-default"
          >
            <img className="hidden dark:flex" src={textLogo} alt="" />
            <div className="dark:hidden flex items-center gap-1">
              <img src={logo} alt="logo" className="w-8 rounded-md" />
              <h2 className="text-primary">Agent Bump</h2>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex flex-grow justify-end">
            <NavigationMenu>
              <NavigationMenuList className="flex gap-6">
                {navItems.map(({ name, href }) => {
                  const isActive = activeItem === name;
                  return (
                    <NavigationMenuItem key={name}>
                      <NavigationMenuLink
                        href={href}
                        onClick={() => setActiveItem(name)}
                        className={clsx(
                          "text-muted-foreground text-sm hover:text-blue-500 transition-colors duration-300 relative",
                          isActive &&
                            "dark:bg-custom-green-gradient dark:bg-clip-text dark:text-transparent text-blue"
                        )}
                      >
                        {name}
                        {isActive && (
                          <span
                            className="absolute -bottom-1 left-0 right-0 h-[1px] rounded-full bg-blue-500 dark:bg-custom-green-gradient"
                            style={{ marginTop: "5px" }}
                          />
                        )}
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  );
                })}
              </NavigationMenuList>
            </NavigationMenu>
            <Link to={"/auth/login"}>
              <Button
                className="ml-6 px-8 rounded-full bg-custom-green-gradient text-black hover:to-blue-700 shadow-md hover:animate-pulse transition"
                asChild
              >
                Login
              </Button>
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <div className="lg:hidden">
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className=" focus:outline-none focus:ring-2 focus:ring-blue-400 rounded"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Dialog */}
      <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
        <DialogContent className="fixed top-0 right-0 w-full mt-[300px]  p-6 shadow-lg overflow-auto">
          <AnimatePresence>
            <motion.ul
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-6  font-medium"
            >
              {navItems.map(({ name, href }) => {
                const isActive = activeItem === name;
                return (
                  <li key={name}>
                    <a
                      href={href}
                      onClick={() => {
                        setActiveItem(name);
                        setMobileOpen(false);
                      }}
                      className={clsx(
                        "block px-2 py-1 rounded-md hover:text-blue-400 transition-colors duration-300",
                        isActive &&
                          "bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent"
                      )}
                    >
                      {name}
                    </a>
                  </li>
                );
              })}
              <li>
                <Button
                  className="w-full rounded-full bg-custom-green-gradient text-black hover:to-blue-700 shadow-md hover:animate-pulse transition"
                  asChild
                >
                  <Link to={"/auth/login"}>Login</Link>
                </Button>
              </li>
            </motion.ul>
          </AnimatePresence>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default Navbar;
