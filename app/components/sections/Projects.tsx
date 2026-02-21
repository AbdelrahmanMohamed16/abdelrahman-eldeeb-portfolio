import { Button, Chip, Grid, Paper, Stack, Typography } from "@mui/material";
import Section from "../Section";

type Project = {
  title: string;
  desc: string;
  stack: string[];
  links?: { caseStudy?: string; github?: string; live?: string };
};

const projects: Project[] = [
  {
    title: "Cairo Dictionary",
    desc: "A modern, responsive dictionary web app built with Next.js and MUI.",
    stack: ["Next.js", "NodeJS", "MUI"],
    links: {
      caseStudy:
        "https://drive.google.com/file/d/1YQLwthdPDKGGJsRjMekAQ9OBBxHTgMty/view?usp=drive_link",
      github: "https://github.com/moazadly/cairo_dictionary_main",
      live: "https://cairo-dictionary-main.vercel.app/",
    },
  },
  {
    title: "Worknest",
    desc: "A sleek, minimal landing page for a coworking space, built with React and MUI.",
    stack: ["React", "MUI"],
    links: {
      github: "https://github.com/AbdelrahmanMohamed16/Worknest",
      live: "https://worknest-client.vercel.app/",
    },
  },
  {
    title: "Portfolio Template",
    desc: "A clean, customizable portfolio template built with HTML, CSS.",
    stack: ["HTML", "CSS"],
    links: {
      github: "#https://github.com/AbdelrahmanMohamed16/Simone_Portfolio",
      live: "https://simoneportfolio.netlify.app/",
    },
  },
];

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      subtitle="A small selection of work focused on UI quality and maintainable frontend code."
    >
      <Grid container spacing={2.5}>
        {projects.map((p) => (
          <Grid key={p.title} size={{ xs: 12, md: 6 }}>
            {" "}
            <Paper
              sx={{
                p: 3,
                height: "100%",
                transition: "transform 160ms ease, border-color 160ms ease",
                "&:hover": {
                  transform: "translateY(-3px)",
                  borderColor: "rgba(91,167,255,0.35)",
                },
              }}
            >
              <Typography sx={{ fontWeight: 900, fontSize: 18 }}>
                {p.title}
              </Typography>
              <Typography sx={{ mt: 1, color: "text.secondary" }}>
                {p.desc}
              </Typography>

              <Stack
                direction="row"
                spacing={1}
                sx={{ mt: 2, flexWrap: "wrap" }}
              >
                {p.stack.map((t) => (
                  <Chip
                    key={t}
                    label={t}
                    size="small"
                    sx={{ bgcolor: "rgba(230,238,249,0.06)" }}
                  />
                ))}
              </Stack>

              <Stack
                direction="row"
                spacing={1.5}
                sx={{ mt: 3, flexWrap: "wrap" }}
              >
                {p.links?.caseStudy && (
                  <Button
                    size="small"
                    variant="contained"
                    href={p.links?.caseStudy || "#"}
                  >
                    Case Study
                  </Button>
                )}
                <Button
                  size="small"
                  variant="text"
                  href={p.links?.github || "#"}
                >
                  GitHub
                </Button>
                <Button size="small" variant="text" href={p.links?.live || "#"}>
                  Live
                </Button>
              </Stack>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Section>
  );
}
