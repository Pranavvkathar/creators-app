import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { AuthFlowProvider, useAuthFlow } from "@/features/auth/AuthFlowContext";
import { useEffect } from "react";

function Seed({ email, phone }: { email?: string; phone?: string }) {
  const flow = useAuthFlow();
  useEffect(() => {
    if (email) flow.setEmail(email);
    if (phone) flow.setPhone(phone);
    // Seed once, before the screen under test reads the flow.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}

/** Renders an auth step as if the creator had already entered an email or phone. */
export function renderWithFlow(ui: ReactElement, seed: { email?: string; phone?: string } = {}) {
  return render(
    <AuthFlowProvider>
      <Seed {...seed} />
      {ui}
    </AuthFlowProvider>,
  );
}
