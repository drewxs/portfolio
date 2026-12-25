import logo from "@/../public/logo.png";

import { Container } from "./container";
import { Img } from "./image";
import { NavShell } from "./nav-shell";
import { Socials } from "./socials";
import { ThemeChanger } from "./theme-changer";

export const Navbar = () => {
  return (
    <NavShell>
      <Container className="flex justify-between">
        <div className="flex items-center gap-4">
          <Img src={logo} alt="Logo" height={36} loading="eager" />
          <p className="text-2xl/normal font-medium max-xs:hidden">Andrew X. Shah</p>
          <p className="text-2xl/normal font-medium xs:hidden">Andrew S.</p>
        </div>
        <div className="flex items-center">
          <Socials iconClassName="text-steel" />
          <ThemeChanger />
        </div>
      </Container>
    </NavShell>
  );
};
