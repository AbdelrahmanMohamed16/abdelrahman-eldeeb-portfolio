"use client";

import * as React from "react";
import {
  AppBar,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  Stack,
  Toolbar,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import BrandMark from "./BrandMark";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

const links = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [open, setOpen] = React.useState(false);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        borderBottom: "1px solid",
        borderColor: "divider",
        backgroundColor: "rgba(11,18,32,0.65)",
        backdropFilter: "blur(10px)",
      }}
    >
      <Container>
        <Toolbar disableGutters sx={{ minHeight: 72, gap: 2 }}>
          <Box component="a" href="#top" sx={{ mr: "auto" }}>
            <BrandMark compact={isMobile} />
          </Box>

          {isMobile ? (
            <>
              <Button variant="contained" color="primary" href="#contact">
                Let’s Talk
              </Button>
              <IconButton onClick={() => setOpen(true)} aria-label="Open menu">
                <MenuIcon />
              </IconButton>

              <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
                <Box sx={{ width: 300, p: 2.25 }}>
                  <BrandMark />
                  <Divider sx={{ my: 2 }} />
                  <Stack spacing={1}>
                    {links.map((l) => (
                      <Button
                        key={l.href}
                        href={l.href}
                        onClick={() => setOpen(false)}
                        variant="text"
                        sx={{ justifyContent: "flex-start" }}
                      >
                        {l.label}
                      </Button>
                    ))}
                    <Divider sx={{ my: 1 }} />
                    <Button
                      variant="contained"
                      href="#contact"
                      onClick={() => setOpen(false)}
                    >
                      Let’s Talk
                    </Button>
                  </Stack>
                </Box>
              </Drawer>
            </>
          ) : (
            <>
              <Stack direction="row" spacing={0.5}>
                {links.map((l) => (
                  <Button key={l.href} href={l.href} color="inherit">
                    {l.label}
                  </Button>
                ))}
              </Stack>
              <Button variant="contained" color="primary" href="#contact">
                Let’s Talk
              </Button>
            </>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
}
