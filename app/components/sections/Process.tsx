import { Grid, Paper, Typography } from "@mui/material";
import Section from "../Section";

const steps = [
  {
    title: "Discover",
    desc: "Clarify goals, users, constraints, and success metrics.",
  },
  {
    title: "Design",
    desc: "Plan layout structure, component system, and UX flow.",
  },
  {
    title: "Build",
    desc: "Implement reusable components and scalable patterns.",
  },
  {
    title: "Polish & Ship",
    desc: "Performance, responsiveness, accessibility, and final QA.",
  },
];

export default function Process() {
  return (
    <Section
      title="Process"
      subtitle="A simple workflow that keeps projects clean, predictable, and production-ready."
    >
      <Grid container spacing={2}>
        {steps.map((s) => (
          <Grid key={s.title} size={{ xs: 12, md: 3 }}>
            <Paper sx={{ p: 3, height: "100%" }}>
              <Typography sx={{ fontWeight: 900 }}>{s.title}</Typography>
              <Typography sx={{ mt: 1, color: "text.secondary" }}>
                {s.desc}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Section>
  );
}
