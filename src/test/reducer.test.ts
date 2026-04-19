import { appReducer, initialState } from "@/lib/state/reducer";

describe("app reducer", () => {
  it("handles login and logout", () => {
    const loggedIn = appReducer(initialState, {
      type: "LOGIN",
      payload: { email: "test@switchsignal.ai" }
    });
    expect(loggedIn.auth.isLoggedIn).toBe(true);
    expect(loggedIn.auth.email).toBe("test@switchsignal.ai");

    const loggedOut = appReducer(loggedIn, { type: "LOGOUT" });
    expect(loggedOut.auth.isLoggedIn).toBe(false);
  });

  it("updates playbook threshold", () => {
    const next = appReducer(initialState, {
      type: "UPDATE_PLAYBOOK",
      payload: { key: "confidenceThreshold", value: 75 }
    });

    expect(next.playbook.confidenceThreshold).toBe(75);
  });

  it("updates lead status", () => {
    const lead = initialState.inbox.leads[0];
    const next = appReducer(initialState, {
      type: "UPDATE_LEAD_STATUS",
      payload: { id: lead.id, action: "approve" }
    });
    expect(next.inbox.leads[0].status).toBe("approved");
  });

  it("injects a new mock signal at the top of the queue", () => {
    const next = appReducer(initialState, { type: "INJECT_SIGNAL" });
    expect(next.inbox.leads[0].id).toBe("latticeworks");
    expect(next.inbox.selectedLeadId).toBe("latticeworks");
  });
});
