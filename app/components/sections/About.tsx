import { Box, Paper, Stack, Typography } from "@mui/material";
import Section from "../Section";

const highlights = [
  { k: "Focus", v: "React + Next.js + TypeScript" },
  { k: "Style", v: "Minimal premium UI with clean structure" },
  { k: "Strength", v: "Component architecture + performance mindset" },
];

export default function About() {
  return (
    <Section
      id="about"
      title="About"
      subtitle="I build modern web interfaces with a focus on clarity, speed, and maintainable UI architecture."
    >
      <Stack direction={{ xs: "column", md: "row" }} spacing={2.5}>
        <Box sx={{ flex: 1 }}>
          <Typography sx={{ color: "text.secondary", maxWidth: 720 }}>
            I enjoy turning ideas into production-ready web experiences—clean
            layout, reusable components, and thoughtful UX. I prefer calm,
            structured design that feels premium without being loud.
          </Typography>

          <Typography sx={{ mt: 2, color: "text.secondary", maxWidth: 720 }}>
            My process is simple: understand the goal, define the UI system,
            build the components, then polish performance and details.
          </Typography>

          <Paper
            sx={{
              mt: 3,
              p: 2.5,
              bgcolor: "rgba(230,238,249,0.03)",
            }}
          >
            <Typography sx={{ fontWeight: 800 }}>
              What you can expect
            </Typography>
            <Box
              component="ul"
              sx={{ mt: 1, pl: 2.2, color: "text.secondary" }}
            >
              <li>Consistent spacing, typography, and component patterns</li>
              <li>Responsive layout and clean UI states</li>
              <li>Performance-aware implementation</li>
            </Box>
          </Paper>
        </Box>

        <Paper sx={{ flex: 1, p: 3 }}>
          <Typography variant="overline" sx={{ color: "text.secondary" }}>
            Snapshot
          </Typography>

          <Stack spacing={2} sx={{ mt: 1.5 }}>
            {highlights.map((h) => (
              <Box key={h.k}>
                <Typography sx={{ fontWeight: 800 }}>{h.k}</Typography>
                <Typography sx={{ color: "text.secondary" }}>{h.v}</Typography>
              </Box>
            ))}
          </Stack>

          <Box
            sx={{
              mt: 3,
              borderTop: "1px solid",
              borderColor: "divider",
              pt: 2.5,
            }}
          >
            <Typography sx={{ fontWeight: 800 }}>Now</Typography>
            <Typography sx={{ color: "text.secondary" }}>
              Building a branding and social media presence.
            </Typography>
          </Box>
        </Paper>
      </Stack>
    </Section>
  );
}
