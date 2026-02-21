import { Box, Container, Typography } from "@mui/material";

export default function Section({
  id,
  title,
  subtitle,
  children,
}: {
  id?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <Box id={id} sx={{ py: { xs: 8, md: 12 } }}>
      <Container>
        <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 36 } }}>
          {title}
        </Typography>
        {subtitle ? (
          <Typography sx={{ mt: 1.5, color: "text.secondary", maxWidth: 760 }}>
            {subtitle}
          </Typography>
        ) : null}
        <Box sx={{ mt: 3 }}>{children}</Box>
      </Container>
    </Box>
  );
}
