// The shell owns auth. In a real app this would come from a login flow /
// cookie / SSO. Here we just fake one token so every mini-app can be handed
// the same value via mount(container, { token }).
export function getSharedToken(): string {
  return "demo-shared-token-abc123";
}
