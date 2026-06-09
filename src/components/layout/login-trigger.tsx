"use client";

import { useState } from "react";
import { LoginModal } from "../ui/login-modal";

export function LoginTrigger() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="button button-primary"
        style={{ height: 38, fontSize: "0.88rem" }}
        onClick={() => setOpen(true)}
        type="button"
      >
        Sign in
      </button>
      <LoginModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}
