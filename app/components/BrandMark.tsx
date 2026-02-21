import { Box, Typography } from "@mui/material";

export default function BrandMark({ compact }: { compact?: boolean }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
      <Box
        aria-label="AE Monogram"
        sx={{
          width: compact ? 34 : 40,
          height: compact ? 34 : 40,
          borderRadius: 2.5,
          border: "1px solid",
          borderColor: "divider",
          display: "grid",
          placeItems: "center",
          background: "rgba(230,238,249,0.02)",
        }}
      >
        <Typography
          sx={{
            fontWeight: 900,
            letterSpacing: -1,
            color: "common.white", // PURE WHITE
            fontSize: compact ? 16 : 18,
            lineHeight: 1,
          }}
        >
          AE
        </Typography>
      </Box>

      <Box sx={{ display: { xs: "none", sm: "block" } }}>
        <Typography sx={{ fontWeight: 850, letterSpacing: -0.2 }}>
          Abdelrahman Eldeeb
        </Typography>
        <Typography sx={{ color: "text.secondary", fontSize: 13, mt: -0.2 }}>
          Frontend Engineer
        </Typography>
      </Box>
    </Box>
  );
}
