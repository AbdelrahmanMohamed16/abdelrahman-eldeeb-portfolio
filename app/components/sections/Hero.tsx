import {
  Box,
  Button,
  Chip,
  Container,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";

export default function Hero() {
  return (
    <Box id="top" sx={{ pt: { xs: 8, md: 10 }, pb: { xs: 6, md: 8 } }}>
      <Container>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={4}
          alignItems="center"
        >
          <Box sx={{ flex: 1 }}>
            <Chip
              label="Frontend Engineer • React / Next.js"
              variant="outlined"
              sx={{ mb: 2, borderColor: "divider", color: "text.secondary" }}
            />

            <Typography
              variant="h1"
              sx={{ fontSize: { xs: 40, md: 64 }, lineHeight: 1.05 }}
            >
              Abdelrahman Eldeeb
            </Typography>

            <Typography
              sx={{
                mt: 2,
                fontSize: { xs: 16, md: 18 },
                color: "text.secondary",
                maxWidth: 660,
              }}
            >
              I build modern, high-performance web interfaces with clean UI
              architecture and a premium level of polish.
            </Typography>

            <Stack
              direction="row"
              spacing={1.25}
              sx={{ mt: 3, flexWrap: "wrap" }}
            >
              {["React", "Next.js", "TypeScript", "MUI"].map((t) => (
                <Chip
                  key={t}
                  label={t}
                  size="small"
                  sx={{ bgcolor: "rgba(230,238,249,0.06)" }}
                />
              ))}
            </Stack>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.5}
              sx={{ mt: 4 }}
            >
              <Button
                variant="contained"
                href="#projects"
                endIcon={<ArrowOutwardIcon />}
              >
                View Projects
              </Button>
              <Button variant="outlined" href="#contact">
                Contact
              </Button>
            </Stack>
          </Box>

          <Box sx={{ flex: 1, width: "100%" }}>
            <Paper
              sx={{
                p: 3,
                minHeight: 260,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <Typography variant="overline" sx={{ color: "text.secondary" }}>
                Minimal Premium
              </Typography>
              <Typography
                variant="h3"
                sx={{ mt: 1, fontSize: { xs: 22, md: 26 } }}
              >
                Component-first UI systems
              </Typography>
              <Typography sx={{ mt: 1.5, color: "text.secondary" }}>
                Structured layouts, reusable components, and attention to
                performance.
              </Typography>

              <Box
                sx={{
                  position: "absolute",
                  right: -80,
                  bottom: -80,
                  width: 240,
                  height: 240,
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, rgba(91,167,255,0.25), transparent 60%)",
                }}
              />
            </Paper>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
