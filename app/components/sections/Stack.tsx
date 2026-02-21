import { Chip, Grid, Paper, Stack, Typography } from "@mui/material";
import Section from "../Section";

const stackCards = [
  {
    title: "Frontend Core",
    desc: "Strong fundamentals for clean, predictable UI.",
    items: ["HTML", "CSS", "JavaScript", "TypeScript"],
  },
  {
    title: "Frameworks",
    desc: "Modern React apps with Next.js patterns.",
    items: ["React", "Next.js (App Router)", "Routing", "Data fetching"],
  },
  {
    title: "Tooling",
    desc: "Workflow that supports shipping quality.",
    items: ["Git", "Vercel", "API integration", "Clean structure"],
  },
];

export default function StackSection() {
  return (
    <Section
      id="stack"
      title="Stack"
      subtitle="Tools I use to build scalable, polished frontends."
    >
      <Grid container spacing={2.5}>
        {stackCards.map((c) => (
          <Grid key={c.title} size={{ xs: 12, md: 6 }}>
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
                {c.title}
              </Typography>
              <Typography sx={{ mt: 1, color: "text.secondary" }}>
                {c.desc}
              </Typography>

              <Stack
                direction="row"
                spacing={1}
                sx={{ mt: 2, flexWrap: "wrap" }}
              >
                {c.items.map((t) => (
                  <Chip
                    key={t}
                    label={t}
                    size="small"
                    sx={{ bgcolor: "rgba(230,238,249,0.06)" }}
                  />
                ))}
              </Stack>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Section>
  );
}
