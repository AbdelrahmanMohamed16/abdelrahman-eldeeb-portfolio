import { Box, Container, Divider, Stack, Typography } from "@mui/material";

const items = [
  "Fast UI",
  "Responsive by default",
  "Clean architecture",
  "Production-ready",
];

export default function ProofBar() {
  return (
    <Box sx={{ py: 3 }}>
      <Container>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={2}
          alignItems={{ xs: "flex-start", md: "center" }}
          justifyContent="space-between"
          sx={{
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 3,
            px: 3,
            py: 2.5,
            bgcolor: "rgba(230,238,249,0.03)",
          }}
        >
          {items.map((t, i) => (
            <Stack key={t} direction="row" spacing={2} alignItems="center">
              <Typography sx={{ color: "text.secondary" }}>{t}</Typography>
              {i !== items.length - 1 && (
                <Divider
                  orientation="vertical"
                  flexItem
                  sx={{
                    display: { xs: "none", md: "block" },
                    borderColor: "divider",
                  }}
                />
              )}
            </Stack>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
