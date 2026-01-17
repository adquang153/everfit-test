import type { Route } from "./+types/home";
import { Box, Button, FormControl, TextField } from "@mui/material";
import { redirect, useNavigate } from "react-router";
import { USERNAME_KEY } from "~/config/constants";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // @ts-ignore
    const username = e.target.elements.username.value;

    localStorage.setItem(USERNAME_KEY, username);

    navigate("/metrics", { replace: true });
  };

  return (
    <main className="flex items-center justify-center pt-16 pb-4">
      <div style={{ background: "#fff", borderRadius: "8px", padding: 20 }}>
        <h2 className="login-items">Welcome to the Everfit Interview</h2>
        <Box component="form" onSubmit={handleSubmit}>
          <FormControl fullWidth className="login-items pb-4">
            <TextField
              name="username"
              label="Username"
              size="small"
              required={true}
            />
          </FormControl>
          <Button variant="contained" type="submit" style={{ marginTop: 16 }}>
            Submit
          </Button>
        </Box>
      </div>
    </main>
  );
}
