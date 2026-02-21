import { Box, Button, Chip, Paper, Stack, Typography } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import Section from "../Section";
import Image from "next/image";

export default function FeaturedProject() {
  return (
    <Section
      title="Featured"
      subtitle="One highlighted project that represents My best work."
    >
      <Paper sx={{ p: { xs: 2.5, md: 3 } }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={3}
          alignItems="stretch"
        >
          <Box
            sx={{
              position: "relative",
              flex: 1,
              minHeight: 240,
              borderRadius: 3,
              overflow: "hidden",
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <Image
              src="/assets/imgs/featuredProject.png"
              alt="Featured Project"
              fill
              style={{ objectFit: "cover" }}
            />
          </Box>

          <Box sx={{ flex: 1 }}>
            <Typography sx={{ fontWeight: 900, fontSize: 22 }}>
              Cairo Dictionary
            </Typography>

            <Typography sx={{ mt: 1.5, color: "text.secondary" }}>
              Helping people learn Arabic by building a modern, user-friendly
              dictionary
            </Typography>

            <Stack direction="row" spacing={1} sx={{ mt: 2, flexWrap: "wrap" }}>
              {["Next.js", "NodeJS", "MUI"].map((t) => (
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
              sx={{ mt: 3 }}
            >
              <Button
                variant="contained"
                endIcon={<ArrowOutwardIcon />}
                target="_blank"
                href="https://drive.google.com/file/d/1YQLwthdPDKGGJsRjMekAQ9OBBxHTgMty/view?usp=drive_link"
              >
                Read Case Study
              </Button>
              <Button
                variant="outlined"
                target="_blank"
                href="https://cairo-dictionary-main.vercel.app/"
              >
                Live Demo
              </Button>
            </Stack>
          </Box>
        </Stack>
      </Paper>
    </Section>
  );
}
