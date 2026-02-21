"use client";

import {
  Box,
  Button,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import Section from "../Section";

export default function Contact() {
  return (
    <Section
      id="contact"
      title="Contact"
      subtitle="Tell me about your project or role. I’ll reply with clear next steps."
    >
      <Stack direction={{ xs: "column", md: "row" }} spacing={2.5}>
        <Box sx={{ flex: 1 }}>
          <Paper sx={{ p: 3 }}>
            <Typography sx={{ fontWeight: 900, fontSize: 18 }}>
              Abdelrahman Eldeeb
            </Typography>
            <Typography sx={{ mt: 0.5, color: "text.secondary" }}>
              Frontend Engineer
            </Typography>

            <Box
              sx={{
                mt: 2,
                borderTop: "1px solid",
                borderColor: "divider",
                pt: 2,
              }}
            >
              <Typography sx={{ fontWeight: 800 }}>Email</Typography>
              <Typography sx={{ color: "text.secondary" }}>
                abdelrahmanmohamed2711@gmail.com
              </Typography>

              <Typography sx={{ mt: 2, fontWeight: 800 }}>Links</Typography>
              <Typography sx={{ color: "text.secondary" }}>
                <Button
                  variant="text"
                  href="https://github.com/AbdelrahmanMohamed16"
                  target="_blank"
                >
                  GitHub
                </Button>
                <Button
                  variant="text"
                  href="https://www.linkedin.com/in/abdelrahman-mohamed2711/"
                  target="_blank"
                >
                  LinkedIn
                </Button>
              </Typography>
            </Box>
          </Paper>
        </Box>

        <Paper sx={{ flex: 1, p: 3 }}>
          <form action="https://formspree.io/f/xaqdpqgz" method="POST">
            <Stack spacing={2}>
              <TextField label="Name" name="name" fullWidth required />
              <TextField
                label="Email"
                name="email"
                type="email"
                fullWidth
                required
              />
              <TextField
                label="Message"
                name="message"
                fullWidth
                multiline
                minRows={4}
                required
              />

              <Button variant="contained" size="large" type="submit">
                Send Message
              </Button>
            </Stack>
          </form>
        </Paper>
      </Stack>
    </Section>
  );
}
