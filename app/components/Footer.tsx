import { Box, Container, Divider, Stack, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box sx={{ pb: 6 }}>
      <Container>
        <Divider sx={{ borderColor: "divider" }} />
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={1}
          justifyContent="space-between"
          sx={{ pt: 3 }}
        >
          <Typography sx={{ color: "text.secondary" }}>
            © {new Date().getFullYear()} Abdelrahman Eldeeb
          </Typography>
          <Typography sx={{ color: "text.secondary" }}>
            Built with Next.js + MUI
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
